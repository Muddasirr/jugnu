import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const FIELDS = {
  fullName: "Full name",
  email: "Email",
  whatsapp: "WhatsApp number",
  city: "City",
  country: "Country",
  gender: "Gender",
  age: "Age",
} as const;

type Field = keyof typeof FIELDS;

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.BOOK_CLUB_TO || "thejugnuproject@gmail.com";

  if (!user || !pass) {
    console.error("book-club-signup: SMTP_USER / SMTP_PASS are not set");
    return NextResponse.json({ error: "Sign-ups are temporarily unavailable." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const data = {} as Record<Field, string>;
  for (const key of Object.keys(FIELDS) as Field[]) {
    const value = typeof body[key] === "string" ? (body[key] as string).trim() : "";
    if (!value || value.length > 200) {
      return NextResponse.json({ error: `Please enter a valid ${FIELDS[key].toLowerCase()}.` }, { status: 400 });
    }
    data[key] = value;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }
  const age = Number(data.age);
  if (!Number.isInteger(age) || age < 13 || age > 120) {
    return NextResponse.json({ error: "Please enter a valid age." }, { status: 400 });
  }

  const rows = (Object.keys(FIELDS) as Field[])
    .map(
      (key) =>
        `<tr><td style="padding:6px 12px;font-weight:bold;border:1px solid #ddd">${FIELDS[key]}</td><td style="padding:6px 12px;border:1px solid #ddd">${escapeHtml(data[key])}</td></tr>`
    )
    .join("");
  const text = (Object.keys(FIELDS) as Field[]).map((key) => `${FIELDS[key]}: ${data[key]}`).join("\n");

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 465),
      secure: true,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"Jugnu Reads Sign-ups" <${user}>`,
      to,
      replyTo: data.email,
      subject: `New Jugnu Reads sign-up: ${data.fullName.replace(/[\r\n]/g, " ")}`,
      text: `New Jugnu Reads book club sign-up\n\n${text}`,
      html: `<p>New <strong>Jugnu Reads</strong> book club sign-up:</p><table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">${rows}</table><p style="font-size:12px;color:#666">Reply to this email to contact them directly.</p>`,
    });
  } catch (err) {
    console.error("book-club-signup: failed to send email", err);
    return NextResponse.json({ error: "Something went wrong. Please try again later." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
