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
