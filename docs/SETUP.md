# Kuunganisha Tanzania Yacht Cruising na Firebase + Cloudflare

Mwongozo huu ni wa hatua kwa hatua. Faili zote za config na workflows **tayari zipo kwenye repo**;
hatua zinazosalia ni zile za kwenye dashboard zako (Firebase Console, Cloudflare Dashboard, GitHub Settings)
kwa sababu hizo zinahitaji akaunti yako.

Muundo wa mfumo:

```
Browser (public/index.html)
   │
   ├── Firebase Hosting  ← public/ (website)              [.github/workflows/firebase-hosting.yml]
   ├── Firebase Firestore / Storage ← database + rules     [firestore.rules, storage.rules, firestore.indexes.json]
   └── Cloudflare Worker API ← worker/ (bookings, fleet)   [.github/workflows/cloudflare-worker.yml]
            │
            └── Firestore Admin REST (kupitia FIREBASE_SERVICE_ACCOUNT_JSON secret)
```

---

## SEHEMU A — Firebase (Hosting + Firestore + Storage)

### A1. Unda Firebase project
1. Fungua <https://console.firebase.google.com> → **Add project**.
2. Jina: `tanzania-yacht-cruising` (au jina lolote — kama unabadilisha, badilisha pia `.firebaserc` na `vars.FIREBASE_PROJECT_ID` kwenye GitHub).
3. Google Analytics: unaweza kuizima kwa sasa.
4. Bofya **Continue** hadi project iundwe.

### A2. Ongeza Web App (kupata config)
1. Project Overview → ⚙ **Project settings** → tab **General**.
2. Chini kwenye **Your apps** → bofya icon ya **Web** `</>`.
3. App nickname: `tanzania-yacht-cruising-web` → **Register app**.
4. Nakili **SDK setup and configuration → Config** (kitu kama):
   ```js
   const firebaseConfig = {
     apiKey: "AIza...",
     authDomain: "tanzania-yacht-cruising.firebaseapp.com",
     projectId: "tanzania-yacht-cruising",
     storageBucket: "tanzania-yacht-cruising.firebasestorage.app",
     messagingSenderId: "1234567890",
     appId: "1:1234567890:web:abc123",
     measurementId: "G-XXXXXXX"
   };
   ```

### A3. Weka config kwenye repo (njia 2 — chagua moja)
- **Njia 1 (inayopendekezwa): GitHub repo variable**
  GitHub → repo → **Settings → Secrets and variables → Actions → Variables** → **New repository variable**:
  - Name: `FIREBASE_WEB_CONFIG`
  - Value: JSON ya mstari mmoja, mf:
    `{"apiKey":"AIza...","authDomain":"tanzania-yacht-cruising.firebaseapp.com","projectId":"tanzania-yacht-cruising","storageBucket":"tanzania-yacht-cruising.firebasestorage.app","messagingSenderId":"1234567890","appId":"1:1234567890:web:abc123"}`
  - Workflow ya Firebase itaandika faili `public/js/firebase-config.js` wakati wa deploy.
- **Njia 2: faili moja kwa moja**
  ```bash
  cp public/js/firebase-config.example.js public/js/firebase-config.js
  # badilisha thamani na config halisi
  ```
  Kumbuka: Firebase web config **si siri** (inaonekana kwenye browser). Siri ni service account (A4).

### A4. Unda Service Account (kwa GitHub Actions na Cloudflare Worker)
1. Firebase Console → ⚙ **Project settings** → tab **Service accounts**.
2. Bofya **Generate new private key** → **Generate key** → faili `.json` litapakuliwa.
3. **Usiliweke kwenye repo kamwe.** Linaitumika sehemu mbili:
   - GitHub secret (A5) — kwa deploy ya Hosting/rules
   - Cloudflare Worker secret (B4) — kwa API ya bookings
4. Kwa usalama zaidi (hiari): badilisha jina la key ukiwa kwenye Google Cloud Console → IAM → Service Accounts → `firebase-adminsdk-...` → Keys.

### A5. Weka GitHub secret ya Firebase
GitHub → repo → **Settings → Secrets and variables → Actions → Secrets** → **New repository secret**:
- Name: `FIREBASE_SERVICE_ACCOUNT`
- Value: **maudhui yote ya faili la JSON** (mstari mmoja au yalivyo — GitHub inaruhusu multiline).

### A6. Washa Firestore na Storage
1. Firebase Console → **Build → Firestore Database** → **Create database** → chagua region (kwa Tanzania: `europe-west1` au `nam5`; `europe-west1` iko karibu) → **Start in production mode** → **Create**.
2. Firebase Console → **Build → Storage** → **Get started** → production mode → region ile ile.
3. Rules na indexes zitasambazwa na workflow kutoka `firestore.rules`, `firestore.indexes.json`, `storage.rules` — hakuna kitu cha kunakili kwa mkono.

### A7. Washa Hosting (mara ya kwanza tu)
Firebase CLI inaweza kuwaasa; lakini workflow ya GitHub ita-deploy moja kwa moja.
Kwa mara ya kwanza tu unaweza kuhitaji kukubali Hosting kwenye console: **Build → Hosting → Get started** (usimalize wizard; workflow inatosha).

---

## SEHEMU B — Cloudflare (Worker API)

### B1. Pata Account ID na API Token
1. Fungua <https://dash.cloudflare.com> → **Workers & Pages** (upande wa kushoto).
2. **Account ID** iko kwenye sidebar ya Workers & Pages / URL ya dashboard.
3. API Token: **My Profile (juu kulia) → API Tokens → Create Token → Custom token**:
   - Permissions:
     - `Account → Workers Scripts → Edit`
     - `Account → Account Settings → Read`
   - Account Resources: akaunti yako (`Wisman-A`'s Account).
   - **Continue → Create Token → nakili** (inaonekana mara moja tu).

> Kama ulishaunda token kwa `wise-ai` ikiruhusu Workers Scripts Edit kwenye akaunti hiyo hiyo, unaweza kuitumia tena — lakini token mpya ya repo hii ni salama zaidi.

### B2. Weka GitHub secrets za Cloudflare
GitHub → repo → **Settings → Secrets and variables → Actions → Secrets** → **New repository secret**:
- `CLOUDFLARE_API_TOKEN` — token ya B1
- `CLOUDFLARE_ACCOUNT_ID` — account ID ya B1

### B3. Weka Worker secrets (FIREBASE_SERVICE_ACCOUNT_JSON na SITE_ORIGIN)
Baada ya deployment ya kwanza (au kabla, ukiwa na wrangler):

```bash
cd worker
npm install
npx wrangler login          # mara ya kwanza tu (browser)
npx wrangler secret put FIREBASE_SERVICE_ACCOUNT_JSON   # paste JSON ya service account (A4) kama mstari mmoja
```

Au kwenye Cloudflare Dashboard: **Workers & Pages → tanzania-yacht-api → Settings → Variables and Secrets → Add**:
- `FIREBASE_SERVICE_ACCOUNT_JSON` (Secret): JSON ya service account yote (mstari mmoja, `\n` ndani ya `private_key` inakubalika).
- (Hiari) `ALLOWED_ORIGINS` (Variable): `https://tanzania-yacht-cruising.firebaseapp.com,https://tanzaniayachtcruising.co.tz`

Kumbuka: `SITE_ORIGIN` ipo kwenye `worker/wrangler.jsonc` (`vars`), default `https://tanzania-yacht-cruising.web.app`.
Kama project yako ya Firebase ina jina tofauti, badilisha `SITE_ORIGIN` pia.

### B4. Angalia Worker baada ya deploy
```bash
curl https://tanzania-yacht-api.<subdomain-yako>.workers.dev/health
# {"ok":true,"service":"tanzania-yacht-api"}
```

---

## SEHEMU C — Deployment kupitia GitHub Actions

Baada ya kuweka secrets zote:
- **Push kwenye `main` (au merge PR)**:
  - `.github/workflows/firebase-hosting.yml` → inadeploy `public/` kwenye Firebase Hosting + firestore.rules + storage.rules + indexes.
  - `.github/workflows/cloudflare-worker.yml` → inadeploy `worker/` kwenye Cloudflare Workers.
- **Pull Request**: workflow ya Firebase inaunda **Preview Channel** ya siku 7 na comment link kwenye PR.
- Unaweza kuzindua kwa mkono: GitHub → Actions → chagua workflow → **Run workflow**.

### Taja domains (baadaye)
- Firebase Hosting custom domain: **Build → Hosting → Add custom domain**.
- Cloudflare custom domain ya Worker: **Workers & Pages → tanzania-yacht-api → Settings → Domains & Routes → Add**.
- Ukiweka domain tofauti, ongeza kwenye `ALLOWED_ORIGINS` (Worker) na badilisha `SITE_ORIGIN` kwenye `worker/wrangler.jsonc`.

---

## SEHEMU C2 — Kuoanisha UI na API (baada ya Worker ku-deploy)

1. Fungua `public/js/config.js`, weka URL ya Worker:
   ```js
   window.TYC_API_BASE = "https://tanzania-yacht-api.<subdomain-yako>.workers.dev";
   ```
   (Acha `""` kama unataka fomu itumie WhatsApp pekee.)
2. Fungua `public/js/app.js`, badilisha `WHATSAPP="255XXXXXXXXX"` na namba halisi ya biashara
   (mtindo wa kimataifa, tarakimu tu — mf. `255712345678`).
3. Kumbuka: fomu ya booking ya kamili ina sehemu ya **barua pepe** (si lazima kujaza).
   - Barua pepe imejazwa + `TYC_API_BASE` imewekwa → booking inatumwa kwa Worker, inahifadhiwa
     Firestore (`bookings`), na mtumiaji anapata **kumbukumbu (TYC-XXXXXX)** + link ya WhatsApp.
   - Bila barua pepe / bila API / nje ya mtandao → booking inafunguka WhatsApp kama kawaida.
4. `yachtId` ya sasa inayotumwa na UI ni `main-catamaran`. Kama unataka boti nyingi,
   ongeza nyaraka kwenye collection ya `fleet` (ID kama `main-catamaran`, `zanzibar-sunset`) na
   sasisha UI ipitishe `yachtId` sahihi.

## SEHEMU D — Local development (hiari)

```bash
# 1. Website (static — tumia server yoyote)
npx serve public

# 2. Firebase emulators (Hosting + Firestore + Auth + Storage)
npx firebase-tools emulators:start

# 3. Cloudflare Worker local
cd worker
npm install
npx wrangler dev
```

---

## API ya Worker (mkataba wa awali)

| Method | Path | Maelezo |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/api/fleet` | Orodha ya boti kutoka Firestore `fleet` |
| GET | `/api/availability?yachtId=&date=YYYY-MM-DD` | Kama boti ipo huru siku hiyo |
| POST | `/api/bookings` | Kuwasilisha booking (`name,email,phone,yachtId,cruiseType,date,guests,notes`; `cruiseType`: `sunset`/`private`/`events`/`custom`) → `201 {ok, booking:{id,status}}` |
| GET | `/api/bookings/lookup?id=TYC-XXXXXX&email=` | Kuangalia booking kwa reference + email |

**Mfano wa POST:**
```bash
curl -X POST https://tanzania-yacht-api.<subdomain>.workers.dev/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"name":"Juma Ali","email":"juma@example.com","phone":"+255712345678","yachtId":"laguna-catamaran","date":"2026-12-25","guests":8,"notes":"Sunset cruise"}'
```

---

## Usalama — vitu muhimu
- Service account JSON ni **siri**: GitHub secret + Worker secret pekee; haiwi kwenye `public/` wala frontend.
- `firestore.rules` inaruhusu client kusoma catalog tu; booking zinaandikwa kupitia Worker pekee.
- Baada ya website kukamilika, washa **Firebase App Check** (reCAPTCHA Enterprise) kuzuia abuse.
- Zima API keys zisizotumika, na tumia token tofauti kwa repo tofauti.
