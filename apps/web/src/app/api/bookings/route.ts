import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";

export const runtime = "edge";

export async function POST(request: Request) {
  try {
    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
      return NextResponse.json({ error: "Online booking is temporarily unavailable. Please try again later." }, { status: 503 });
    }

    const body = await request.json() as {
      yacht?: string; name?: string; phone?: string; email?: string;
      date?: string; guests?: number; message?: string;
    };
    const yacht = body.yacht?.trim();
    const name = body.name?.trim();
    const phone = body.phone?.trim();
    const email = body.email?.trim();
    const date = body.date?.trim();
    const guests = Number(body.guests);

    if (!yacht || !name || !phone || !email || !date || !Number.isInteger(guests) || guests < 1 || guests > 25) {
      return NextResponse.json({ error: "Please complete all required fields. Guest count must be between 1 and 25." }, { status: 400 });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
      return NextResponse.json({ error: "Please choose a valid booking date." }, { status: 400 });
    }

    const reference = `TYC-${new Date().toISOString().slice(0,10).replaceAll("-","")}-${crypto.randomUUID().slice(0,6).toUpperCase()}`;
    const sql = neon(databaseUrl);
    await sql`INSERT INTO website_booking_requests
      (booking_reference, yacht_name, customer_name, customer_email, customer_phone, preferred_date, guest_count, special_requests)
      VALUES (${reference}, ${yacht}, ${name}, ${email}, ${phone}, ${date}, ${guests}, ${(body.message || "").trim().slice(0,2000)})`;

    return NextResponse.json({ ok: true, reference }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "We could not save your booking request. Please try again." }, { status: 500 });
  }
}
