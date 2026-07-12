import { createSign } from "node:crypto";

export type BookingPayload = {
  fullName: string;
  email: string;
  phone: string;
  contactMethod: string;
  date: string;
  time: string;
  healthGoal: string;
  notes: string;
};

export type ContactPayload = {
  name: string;
  email: string;
  message: string;
  spam: boolean;
};

type Result<T> = { ok: true; data: T } | { ok: false; error: string };

const EMAIL_RE = /^\S+@\S+\.\S+$/;

const str = (v: unknown): string => (typeof v === "string" ? v.trim() : "");

export function validateBooking(body: unknown): Result<BookingPayload> {
  if (typeof body !== "object" || body === null) return { ok: false, error: "Invalid request body" };
  const b = body as Record<string, unknown>;
  const data: BookingPayload = {
    fullName: str(b.fullName),
    email: str(b.email),
    phone: str(b.phone),
    contactMethod: str(b.contactMethod),
    date: str(b.date),
    time: str(b.time),
    healthGoal: str(b.healthGoal),
    notes: str(b.notes),
  };
  for (const [k, v] of Object.entries(data)) {
    if (k !== "notes" && !v) return { ok: false, error: `Missing required field: ${k}` };
  }
  if (!EMAIL_RE.test(data.email)) return { ok: false, error: "Invalid email address" };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) return { ok: false, error: "Invalid date" };
  if (!/^\d{2}:\d{2}$/.test(data.time)) return { ok: false, error: "Invalid time" };
  if (b.consent !== true) return { ok: false, error: "Consent is required" };
  return { ok: true, data };
}

export function validateContact(body: unknown): Result<ContactPayload> {
  if (typeof body !== "object" || body === null) return { ok: false, error: "Invalid request body" };
  const b = body as Record<string, unknown>;
  const data: ContactPayload = {
    name: str(b.name),
    email: str(b.email),
    message: str(b.message),
    spam: str(b.company) !== "",
  };
  if (!data.name || !data.message) return { ok: false, error: "Missing required field" };
  if (!EMAIL_RE.test(data.email)) return { ok: false, error: "Invalid email address" };
  return { ok: true, data };
}

export const json = (status: number, body: unknown): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

export function bookingDescription(b: BookingPayload): string {
  return [
    `Name: ${b.fullName}`,
    `Email: ${b.email}`,
    `Phone: ${b.phone}`,
    `Preferred contact: ${b.contactMethod}`,
    `Requested slot: ${b.date} ${b.time} (Asia/Bangkok)`,
    `Health goal: ${b.healthGoal}`,
    `Notes: ${b.notes || "-"}`,
  ].join("\n");
}

// ponytail: hand-rolled service-account JWT (~20 lines) instead of the
// googleapis SDK; swap to google-auth-library if more Google APIs are added.
async function googleAccessToken(): Promise<string> {
  const iss = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!iss || !key) throw new Error("Google service account env vars not set");
  const now = Math.floor(Date.now() / 1000);
  const enc = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${enc({ alg: "RS256", typ: "JWT" })}.${enc({
    iss,
    scope: "https://www.googleapis.com/auth/calendar.events",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(key, "base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${signature}`,
    }),
  });
  if (!res.ok) throw new Error(`Google token exchange failed: ${res.status} ${await res.text()}`);
  return (await res.json()).access_token;
}

export async function createCalendarEvent(b: BookingPayload): Promise<void> {
  const calendarId = process.env.GOOGLE_CALENDAR_ID;
  if (!calendarId) throw new Error("GOOGLE_CALENDAR_ID not set");
  const token = await googleAccessToken();
  const start = new Date(`${b.date}T${b.time}:00+07:00`);
  const end = new Date(start.getTime() + 45 * 60 * 1000);
  const res = await fetch(
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        summary: `Consultation: ${b.fullName}`,
        description: bookingDescription(b),
        start: { dateTime: start.toISOString(), timeZone: "Asia/Bangkok" },
        end: { dateTime: end.toISOString(), timeZone: "Asia/Bangkok" },
      }),
    },
  );
  if (!res.ok) throw new Error(`Calendar event creation failed: ${res.status} ${await res.text()}`);
}

export async function sendAdminEmail(subject: string, text: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ADMIN_EMAIL;
  if (!apiKey || !to) throw new Error("Resend env vars not set");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.FROM_EMAIL || "onboarding@resend.dev",
      to: [to],
      subject,
      text,
    }),
  });
  if (!res.ok) throw new Error(`Resend send failed: ${res.status} ${await res.text()}`);
}
