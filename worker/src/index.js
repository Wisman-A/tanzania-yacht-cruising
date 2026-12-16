/**
 * Cloudflare Worker API — Tanzania Yacht Cruising
 *
 * Routes:
 *   GET  /health                      → { ok: true }
 *   GET  /api/fleet                   → public fleet list (from Firestore `fleet`)
 *   GET  /api/availability?yachtId=&date=YYYY-MM-DD → { available: boolean }
 *   POST /api/bookings                → submit a booking request (validate + store, status: pending)
 *   GET  /api/bookings/lookup?id=TYC-XXXXXX&email= → booking lookup by reference + email
 *
 * Auth to Firestore: Google Service Account JWT (RS256 via WebCrypto) →
 * OAuth2 access token → Firestore REST API. No Node-only dependencies.
 *
 * Secrets / vars:
 *   FIREBASE_SERVICE_ACCOUNT_JSON  (secret) service account JSON with private_key, client_email, project_id
 *   SITE_ORIGIN                    (var)    default allowed origin
 *   ALLOWED_ORIGINS                (var)    optional comma-separated extra allowed origins
 */

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const FIRESTORE_SCOPE = "https://www.googleapis.com/auth/datastore";

// ---------------------------------------------------------------------------
// Utilities
// ---------------------------------------------------------------------------

const enc = new TextEncoder();

function b64url(bytes) {
  let bin = "";
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function b64urlEncodeString(str) {
  return b64url(enc.encode(str));
}

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...extraHeaders
    }
  });
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = new Set(
    [
      env.SITE_ORIGIN,
      ...(env.ALLOWED_ORIGINS ? String(env.ALLOWED_ORIGINS).split(",").map((s) => s.trim()) : [])
    ].filter(Boolean)
  );
  let allowOrigin = "";
  if (origin && allowed.has(origin)) {
    allowOrigin = origin;
  } else if (!origin) {
    allowOrigin = "";
  }
  return {
    "Access-Control-Allow-Origin": allowOrigin || (env.SITE_ORIGIN ?? "*"),
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

function withCors(request, env, response) {
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(corsHeaders(request, env))) headers.set(k, v);
  return new Response(response.body, { status: response.status, headers });
}

// ---------------------------------------------------------------------------
// Service account JWT → OAuth2 access token (cached in module scope)
// ---------------------------------------------------------------------------

let cachedToken = null; // { accessToken, expiresAt }
let cachedServiceAccount = null;

function parseServiceAccount(env) {
  if (cachedServiceAccount) return cachedServiceAccount;
  const raw = env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) throw new Error("FIREBASE_SERVICE_ACCOUNT_JSON secret is not set");
  const sa = typeof raw === "string" ? JSON.parse(raw) : raw;
  if (!sa.client_email || !sa.private_key || !sa.project_id) {
    throw new Error("Service account JSON missing client_email/private_key/project_id");
  }
  cachedServiceAccount = sa;
  return sa;
}

function pemToPkcs8(privateKeyPem) {
  const pem = privateKeyPem
    .replace(/\\n/g, "\n")
    .replace("-----BEGIN PRIVATE KEY-----", "")
    .replace("-----END PRIVATE KEY-----", "")
    .replace(/\s+/g, "");
  const binary = atob(pem);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

async function getAccessToken(env) {
  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && cachedToken.expiresAt - 60 > now) return cachedToken.accessToken;

  const sa = parseServiceAccount(env);
  const header = b64urlEncodeString(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = b64urlEncodeString(
    JSON.stringify({
      iss: sa.client_email,
      scope: FIRESTORE_SCOPE,
      aud: TOKEN_URL,
      iat: now,
      exp: now + 3600
    })
  );
  const unsigned = `${header}.${payload}`;
  const key = await crypto.subtle.importKey(
    "pkcs8",
    pemToPkcs8(sa.private_key),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, enc.encode(unsigned));
  const jwt = `${unsigned}.${b64url(new Uint8Array(sig))}`;

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt
    })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`OAuth token error: ${res.status} ${JSON.stringify(data)}`);
  cachedToken = {
    accessToken: data.access_token,
    expiresAt: now + (data.expires_in || 3600)
  };
  return cachedToken.accessToken;
}

// ---------------------------------------------------------------------------
// Firestore REST helpers
// ---------------------------------------------------------------------------

function fsBase(env) {
  const sa = parseServiceAccount(env);
  return `https://firestore.googleapis.com/v1/projects/${sa.project_id}/databases/(default)/documents`;
}

function toFsValue(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === "string") return { stringValue: v };
  if (typeof v === "boolean") return { booleanValue: v };
  if (typeof v === "number") {
    return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  }
  if (Array.isArray(v)) return { arrayValue: { values: v.map(toFsValue) } };
  if (typeof v === "object") {
    const fields = {};
    for (const [k, val] of Object.entries(v)) fields[k] = toFsValue(val);
    return { mapValue: { fields } };
  }
  return { stringValue: String(v) };
}

function fromFsValue(v) {
  if (!v) return null;
  if ("stringValue" in v) return v.stringValue;
  if ("booleanValue" in v) return v.booleanValue;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return Number(v.doubleValue);
  if ("timestampValue" in v) return v.timestampValue;
  if ("nullValue" in v) return null;
  if ("arrayValue" in v) return (v.arrayValue.values || []).map(fromFsValue);
  if ("mapValue" in v) {
    const out = {};
    for (const [k, val] of Object.entries(v.mapValue.fields || {})) out[k] = fromFsValue(val);
    return out;
  }
  return null;
}

function fromFsDoc(doc) {
  if (!doc || !doc.fields) return null;
  const out = { id: (doc.name || "").split("/").pop() };
  for (const [k, v] of Object.entries(doc.fields)) out[k] = fromFsValue(v);
  return out;
}

async function fsCreate(env, collection, data, docId = null) {
  const token = await getAccessToken(env);
  const url = docId
    ? `${fsBase(env)}/${collection}?documentId=${encodeURIComponent(docId)}`
    : `${fsBase(env)}/${collection}`;
  const fields = {};
  for (const [k, v] of Object.entries(data)) fields[k] = toFsValue(v);
  const res = await fetch(url, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ fields })
  });
  const jsonRes = await res.json();
  if (!res.ok) throw new Error(`Firestore create error: ${res.status} ${JSON.stringify(jsonRes)}`);
  return fromFsDoc(jsonRes);
}

async function fsGet(env, path) {
  const token = await getAccessToken(env);
  const res = await fetch(`${fsBase(env)}/${path}`, {
    headers: { authorization: `Bearer ${token}` }
  });
  if (res.status === 404) return null;
  const jsonRes = await res.json();
  if (!res.ok) throw new Error(`Firestore get error: ${res.status} ${JSON.stringify(jsonRes)}`);
  return fromFsDoc(jsonRes);
}

async function fsRunQuery(env, collection, filters, limit = 50) {
  const token = await getAccessToken(env);
  const composite = {
    compositeFilter: {
      op: "AND",
      filters: filters.map((f) => ({
        fieldFilter: {
          field: { fieldPath: f.field },
          op: f.op || "EQUAL",
          value: toFsValue(f.value)
        }
      }))
    }
  };
  const body = {
    structuredQuery: {
      from: [{ collectionId: collection }],
      where: filters.length === 1 ? composite.compositeFilter.filters[0] : composite,
      limit
    }
  };
  const res = await fetch(`${fsBase(env)}:runQuery`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify(body)
  });
  const jsonRes = await res.json();
  if (!res.ok) throw new Error(`Firestore query error: ${res.status} ${JSON.stringify(jsonRes)}`);
  const docs = [];
  for (const row of Array.isArray(jsonRes) ? jsonRes : []) {
    if (row.document) docs.push(fromFsDoc(row.document));
  }
  return docs;
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const PHONE_RE = /^\+?[0-9\s\-()]{7,20}$/;
const CRUISE_TYPES = ["sunset", "private", "events", "custom"];

function validateBooking(body) {
  const errors = [];
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const phone = String(body.phone ?? "").trim();
  const yachtId = String(body.yachtId ?? "").trim();
  const cruiseType = String(body.cruiseType ?? "sunset").trim();
  const date = String(body.date ?? "").trim();
  const guests = Number(body.guests);
  const notes = String(body.notes ?? "").trim().slice(0, 1000);

  if (name.length < 2 || name.length > 120) errors.push("name must be 2-120 characters");
  if (!EMAIL_RE.test(email)) errors.push("invalid email");
  if (phone && !PHONE_RE.test(phone)) errors.push("invalid phone");
  if (!yachtId || yachtId.length > 100) errors.push("yachtId is required");
  if (!CRUISE_TYPES.includes(cruiseType)) errors.push(`cruiseType must be one of ${CRUISE_TYPES.join(", ")}`);
  if (!DATE_RE.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) {
    errors.push("date must be YYYY-MM-DD");
  } else {
    const today = new Date().toISOString().slice(0, 10);
    if (date < today) errors.push("date cannot be in the past");
  }
  if (!Number.isInteger(guests) || guests < 1 || guests > 50) {
    errors.push("guests must be an integer between 1 and 50");
  }
  return { errors, clean: { name, email, phone, yachtId, cruiseType, date, guests, notes } };
}

function makeRef() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  for (const b of bytes) s += chars[b % chars.length];
  return `TYC-${s}`;
}

// ---------------------------------------------------------------------------
// Route handlers
// ---------------------------------------------------------------------------

async function handleFleet(env) {
  const token = await getAccessToken(env);
  const res = await fetch(`${fsBase(env)}/fleet?pageSize=50`, {
    headers: { authorization: `Bearer ${token}` }
  });
  if (res.status === 404 || res.status === 200) {
    const data = await res.json().catch(() => ({}));
    const docs = (data.documents || []).map(fromFsDoc).filter(Boolean);
    return json({ fleet: docs });
  }
  const data = await res.json();
  throw new Error(`Firestore list error: ${res.status} ${JSON.stringify(data)}`);
}

async function handleAvailability(env, url) {
  const yachtId = (url.searchParams.get("yachtId") || "").trim();
  const date = (url.searchParams.get("date") || "").trim();
  if (!yachtId || !DATE_RE.test(date)) {
    return json({ error: "yachtId and date=YYYY-MM-DD are required" }, 400);
  }
  const active = await fsRunQuery(
    env,
    "bookings",
    [
      { field: "yachtId", value: yachtId },
      { field: "date", value: date },
      { field: "status", op: "IN", value: ["pending", "confirmed"] }
    ],
    5
  );
  return json({ available: active.length === 0, yachtId, date });
}

async function handleCreateBooking(env, request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const { errors, clean } = validateBooking(body || {});
  if (errors.length) return json({ error: "Validation failed", details: errors }, 422);

  // Capacity check if fleet doc exists and has maxGuests
  const yacht = await fsGet(env, `fleet/${clean.yachtId}`).catch(() => null);
  if (yacht && Number.isFinite(Number(yacht.maxGuests)) && clean.guests > Number(yacht.maxGuests)) {
    return json(
      { error: `This yacht carries up to ${yacht.maxGuests} guests` },
      422
    );
  }

  // Availability check (same yacht, same date, active statuses)
  const active = await fsRunQuery(
    env,
    "bookings",
    [
      { field: "yachtId", value: clean.yachtId },
      { field: "date", value: clean.date },
      { field: "status", op: "IN", value: ["pending", "confirmed"] }
    ],
    5
  );
  if (active.length > 0) {
    return json({ error: "This yacht is already booked for that date" }, 409);
  }

  const createdAt = new Date().toISOString();
  const booking = {
    ...clean,
    status: "pending",
    createdAt,
    updatedAt: createdAt
  };

  let saved;
  try {
    saved = await fsCreate(env, "bookings", booking, makeRef());
  } catch (err) {
    // Retry once on duplicate random id collision
    saved = await fsCreate(env, "bookings", booking, makeRef());
  }

  return json(
    {
      ok: true,
      booking: {
        id: saved.id,
        status: saved.status,
        createdAt: saved.createdAt
      }
    },
    201
  );
}

async function handleLookup(env, url) {
  const id = (url.searchParams.get("id") || "").trim().toUpperCase();
  const email = (url.searchParams.get("email") || "").trim().toLowerCase();
  if (!id || !EMAIL_RE.test(email)) {
    return json({ error: "id and email are required" }, 400);
  }
  const doc = await fsGet(env, `bookings/${encodeURIComponent(id)}`);
  if (!doc || doc.email !== email) {
    return json({ error: "Booking not found" }, 404);
  }
  return json({
    booking: {
      id: doc.id,
      status: doc.status,
      yachtId: doc.yachtId,
      date: doc.date,
      guests: doc.guests,
      createdAt: doc.createdAt
    }
  });
}

// ---------------------------------------------------------------------------
// Main fetch handler
// ---------------------------------------------------------------------------

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return withCors(request, env, new Response(null, { status: 204 }));
    }

    try {
      let response;
      if (url.pathname === "/health" || url.pathname === "/api/health") {
        response = json({ ok: true, service: "tanzania-yacht-api" });
      } else if (url.pathname === "/api/fleet" && request.method === "GET") {
        response = await handleFleet(env);
      } else if (url.pathname === "/api/availability" && request.method === "GET") {
        response = await handleAvailability(env, url);
      } else if (url.pathname === "/api/bookings" && request.method === "POST") {
        response = await handleCreateBooking(env, request);
      } else if (url.pathname === "/api/bookings/lookup" && request.method === "GET") {
        response = await handleLookup(env, url);
      } else {
        response = json({ error: "Not found" }, 404);
      }
      return withCors(request, env, response);
    } catch (err) {
      console.error("Worker error:", err && err.stack ? err.stack : err);
      return withCors(
        request,
        env,
        json({ error: "Internal server error" }, 500)
      );
    }
  }
};
