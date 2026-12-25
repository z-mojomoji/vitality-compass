# Booking → Google Calendar + Contact → Admin Email Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the Book Consultation form create a Google Calendar event + admin email, and add a Contact form that emails the admin — via two zero-dependency Vercel serverless functions.

**Architecture:** Real handlers in `web/api/` (Web-standard `export async function POST(request: Request)` signature, Node 20 runtime), one-line re-export shims in root `api/` so functions deploy whichever Vercel Root Directory is configured. Shared pure helpers in `web/api/_lib.ts` (underscore = not routed). Google auth = service-account JWT signed with `node:crypto`, exchanged for an access token; email = plain `fetch` to Resend's REST API.

**Tech Stack:** TypeScript, Vercel Functions (Node 20, global `fetch`), Google Calendar REST v3, Resend REST API, Vitest.

## Global Constraints

- Zero new npm dependencies (runtime or dev).
- Secrets only via env vars: `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_CALENDAR_ID`, `RESEND_API_KEY`, `ADMIN_EMAIL`, `FROM_EMAIL` (optional, defaults `onboarding@resend.dev`). Never commit values.
- Timezone `Asia/Bangkok` (+07:00); event duration 45 minutes.
- Server-side validation is a trust boundary — never skip it.
- All commits local, no push. Commit messages end with `Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>`.
- Repo scripts: `pnpm --filter web test`, `pnpm ci` (typecheck+lint+test+build) from repo root.

---

### Task 1: Validation helpers (TDD)

**Files:**
- Create: `web/api/_lib.ts` (validation part only)
- Test: `web/api/_lib.test.ts`
- Modify: `web/vitest.config.ts:11` (include api tests), `web/tsconfig.app.json:33-40` (add node types + api include)

**Interfaces:**
- Produces:
  - `type BookingPayload = { fullName: string; email: string; phone: string; contactMethod: string; date: string; time: string; healthGoal: string; notes: string }`
  - `type ContactPayload = { name: string; email: string; message: string; spam: boolean }`
  - `validateBooking(body: unknown): { ok: true; data: BookingPayload } | { ok: false; error: string }`
  - `validateContact(body: unknown): { ok: true; data: ContactPayload } | { ok: false; error: string }`

- [ ] **Step 1: Config prep.** In `web/vitest.config.ts` change the include line to:

```ts
    include: ["{src,api}/**/*.{test,spec}.{ts,tsx}"],
```

In `web/tsconfig.app.json` change `"types": ["vitest/globals"]` to `"types": ["vitest/globals", "node"]` and `"include": ["src"]` to `"include": ["src", "api"]`.

- [ ] **Step 2: Write the failing tests** at `web/api/_lib.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { validateBooking, validateContact } from "./_lib";

const booking = {
  fullName: "Jane Doe",
  email: "jane@example.com",
  phone: "+66 123 456 789",
  contactMethod: "email",
  date: "2026-08-01",
  time: "09:30",
  healthGoal: "longevity",
  notes: "",
  consent: true,
};

describe("validateBooking", () => {
  it("accepts a complete payload", () => {
    const r = validateBooking(booking);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data.fullName).toBe("Jane Doe");
  });

  it.each(["fullName", "email", "phone", "contactMethod", "date", "time", "healthGoal"])(
    "rejects missing %s",
    (field) => {
      const r = validateBooking({ ...booking, [field]: "" });
      expect(r.ok).toBe(false);
    },
  );

  it("rejects consent !== true", () => {
    expect(validateBooking({ ...booking, consent: false }).ok).toBe(false);
  });

  it("rejects malformed email, date, time", () => {
    expect(validateBooking({ ...booking, email: "nope" }).ok).toBe(false);
    expect(validateBooking({ ...booking, date: "01-08-2026" }).ok).toBe(false);
    expect(validateBooking({ ...booking, time: "9am" }).ok).toBe(false);
  });

  it("rejects non-object bodies", () => {
    expect(validateBooking(null).ok).toBe(false);
    expect(validateBooking("hi").ok).toBe(false);
  });
});

describe("validateContact", () => {
  const contact = { name: "Jo", email: "jo@example.com", message: "Hello", company: "" };

  it("accepts a complete payload", () => {
    const r = validateContact(contact);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data.spam).toBe(false);
  });

  it("flags honeypot as spam but ok", () => {
    const r = validateContact({ ...contact, company: "SpamCo" });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data.spam).toBe(true);
  });

  it("rejects missing fields and bad email", () => {
    expect(validateContact({ ...contact, name: "" }).ok).toBe(false);
    expect(validateContact({ ...contact, message: "" }).ok).toBe(false);
    expect(validateContact({ ...contact, email: "bad" }).ok).toBe(false);
  });
});
```

- [ ] **Step 3: Run to verify failure.** `pnpm --filter web test` → FAIL (cannot resolve `./_lib`).

- [ ] **Step 4: Minimal implementation** — create `web/api/_lib.ts`:

```ts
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
```

- [ ] **Step 5: Run to verify pass.** `pnpm --filter web test` → all tests PASS (existing useContent tests still green).

- [ ] **Step 6: Commit** `web/api/_lib.ts`, `web/api/_lib.test.ts`, `web/vitest.config.ts`, `web/tsconfig.app.json` — `feat(api): add booking/contact payload validation`.

---

### Task 2: Google Calendar + Resend helpers

**Files:**
- Modify: `web/api/_lib.ts` (append)

**Interfaces:**
- Consumes: `BookingPayload` (Task 1).
- Produces:
  - `json(status: number, body: unknown): Response`
  - `bookingDescription(b: BookingPayload): string`
  - `createCalendarEvent(b: BookingPayload): Promise<void>` (throws on failure)
  - `sendAdminEmail(subject: string, text: string): Promise<void>` (throws on failure)

- [ ] **Step 1: Append to `web/api/_lib.ts`:**

```ts
import { createSign } from "node:crypto";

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
```

- [ ] **Step 2: Verify.** `pnpm --filter web test` still green; `pnpm --filter web typecheck` passes. (Network functions are thin fetch wrappers — covered by the end-to-end check in Task 7, not unit-mocked.)

- [ ] **Step 3: Commit** — `feat(api): add Google Calendar and Resend helpers`.

---

### Task 3: POST /api/book handler + root shim

**Files:**
- Create: `web/api/book.ts`, `api/book.ts`

**Interfaces:**
- Consumes: `validateBooking`, `createCalendarEvent`, `sendAdminEmail`, `bookingDescription`, `json` from `web/api/_lib.ts`.
- Produces: `POST /api/book` → 200 `{ ok: true }` | 400/502 `{ error: string }`.

- [ ] **Step 1: Create `web/api/book.ts`:**

```ts
import {
  bookingDescription,
  createCalendarEvent,
  json,
  sendAdminEmail,
  validateBooking,
} from "./_lib";

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: "Invalid JSON" });
  }
  const v = validateBooking(body);
  if (!v.ok) return json(400, { error: v.error });

  try {
    await createCalendarEvent(v.data);
  } catch (e) {
    console.error("book: calendar failed", e);
    return json(502, { error: "Could not create the booking. Please try again or contact us directly." });
  }

  try {
    await sendAdminEmail(`New consultation booking: ${v.data.fullName}`, bookingDescription(v.data));
  } catch (e) {
    // Booking is already on the calendar — don't fail the request over the notification.
    console.error("book: admin email failed", e);
  }

  return json(200, { ok: true });
}
```

- [ ] **Step 2: Create root shim `api/book.ts`** (repo root; used when Vercel Root Directory = repo root):

```ts
export { POST } from "../web/api/book";
```

- [ ] **Step 3: Verify.** `pnpm --filter web typecheck` passes.

- [ ] **Step 4: Commit** — `feat(api): booking endpoint creates calendar event and emails admin`.

---

### Task 4: POST /api/contact handler + root shim

**Files:**
- Create: `web/api/contact.ts`, `api/contact.ts`

**Interfaces:**
- Consumes: `validateContact`, `sendAdminEmail`, `json` from `web/api/_lib.ts`.
- Produces: `POST /api/contact` → 200 `{ ok: true }` | 400/502 `{ error: string }`. Honeypot hits return 200 without sending.

- [ ] **Step 1: Create `web/api/contact.ts`:**

```ts
import { json, sendAdminEmail, validateContact } from "./_lib";

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: "Invalid JSON" });
  }
  const v = validateContact(body);
  if (!v.ok) return json(400, { error: v.error });
  if (v.data.spam) return json(200, { ok: true }); // honeypot: pretend success, send nothing

  try {
    await sendAdminEmail(
      `New contact message from ${v.data.name}`,
      `Name: ${v.data.name}\nEmail: ${v.data.email}\n\n${v.data.message}`,
    );
  } catch (e) {
    console.error("contact: email failed", e);
    return json(502, { error: "Could not send your message. Please email us directly." });
  }

  return json(200, { ok: true });
}
```

- [ ] **Step 2: Create root shim `api/contact.ts`:**

```ts
export { POST } from "../web/api/contact";
```

- [ ] **Step 3: Verify.** `pnpm --filter web typecheck` passes.

- [ ] **Step 4: Commit** — `feat(api): contact endpoint emails admin with honeypot spam guard`.

---

### Task 5: Wire BookConsultation form to /api/book

**Files:**
- Modify: `web/src/pages/BookConsultation.tsx:67-94` (the mock block inside `handleSubmit`)

**Interfaces:**
- Consumes: `POST /api/book` (Task 3). Request body: `{ ...formData, consent: true }`.

- [ ] **Step 1: Replace lines 67–94** (from `setIsSubmitting(true);` through `setConsent(false);`) with:

```tsx
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, consent }),
      });
      if (!res.ok) throw new Error(String(res.status));
      toast({
        title: "Consultation booked!",
        description:
          "We'll confirm your appointment within 24 hours. Check your email for details.",
      });
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        contactMethod: "",
        date: "",
        time: "",
        healthGoal: "",
        notes: "",
      });
      setConsent(false);
    } catch {
      toast({
        title: "Something went wrong",
        description:
          "Your booking could not be submitted. Please try again, or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
```

(The form data is intentionally NOT reset on failure. The stale `// TODO: Integration point` comment block is deleted.)

- [ ] **Step 2: Verify.** `pnpm --filter web typecheck` and `pnpm --filter web lint` pass. `pnpm --filter web dev`, open `/book`, submit — expect the destructive toast (no backend running under plain Vite) and form data preserved.

- [ ] **Step 3: Commit** — `feat(web): submit bookings to /api/book`.

---

### Task 6: Contact form on Contact page

**Files:**
- Modify: `web/src/pages/Contact.tsx` (add form above the map placeholder in the right-hand column)

**Interfaces:**
- Consumes: `POST /api/contact` (Task 4). Request body: `{ name, email, message, company }` (`company` = hidden honeypot).

- [ ] **Step 1: Convert `Contact` to a stateful component.** Add imports:

```tsx
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
```

Inside the component, before `return`:

```tsx
  const { toast } = useToast();
  const [isSending, setIsSending] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });

  const handleChange = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. We'll get back to you within one business day.",
      });
      setForm({ name: "", email: "", message: "", company: "" });
    } catch {
      toast({
        title: "Something went wrong",
        description: "Your message could not be sent. Please email us directly at hello@Jiva.clinic.",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  };
```

- [ ] **Step 2: Replace the map-placeholder `<div>` (currently lines 109–120)** with a right-column stack: form card first, map placeholder below it:

```tsx
          <div className="space-y-8">
            <div className="bg-card rounded-2xl p-8 border border-border">
              <h2 className="text-2xl font-serif text-foreground mb-6">
                Send us a message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Name *</Label>
                  <Input
                    id="contact-name"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Your name"
                    required
                    className="rounded-xl h-12 bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-email">Email *</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="rounded-xl h-12 bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-message">Message *</Label>
                  <Textarea
                    id="contact-message"
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="How can we help?"
                    required
                    className="rounded-xl min-h-[120px] bg-background resize-none"
                  />
                </div>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => handleChange("company", e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <Button
                  type="submit"
                  size="lg"
                  className="rounded-full px-8 w-full md:w-auto"
                  disabled={isSending}
                >
                  {isSending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden border border-border bg-card min-h-[300px] flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin size={48} className="text-border mx-auto mb-4" />
                <p className="text-muted-foreground text-sm">
                  Interactive map will be displayed here
                </p>
                <p className="text-xs text-muted-foreground/60 mt-2">
                  Google Maps embed integration ready
                </p>
              </div>
            </div>
          </div>
```

- [ ] **Step 3: Verify.** `pnpm --filter web typecheck` + lint pass; `pnpm --filter web dev`, open `/contact`, form renders styled like the booking form, submit shows destructive toast under plain Vite (no backend).

- [ ] **Step 4: Commit** — `feat(web): add contact form posting to /api/contact`.

---

### Task 7: Docs, env templates, full verification

**Files:**
- Modify: `README.md` (new "Booking & contact backend" section), `web/.env.example` (document the serverless env vars)

**Interfaces:** none (docs + verification).

- [ ] **Step 1: Append to `web/.env.example`:**

```bash
# --- Serverless functions (set in Vercel project settings, not VITE_-prefixed;
# --- only needed locally when running `vercel dev`) ---
GOOGLE_SERVICE_ACCOUNT_EMAIL=
GOOGLE_PRIVATE_KEY=
GOOGLE_CALENDAR_ID=
RESEND_API_KEY=
ADMIN_EMAIL=
FROM_EMAIL=
```

- [ ] **Step 2: Add a README section** "Booking & contact backend" covering: the two endpoints and what they do; the env-var table from the spec; one-time setup checklist (create Google Cloud project → enable Google Calendar API → create service account → download JSON key → copy `client_email`/`private_key` into env vars → share the clinic calendar with the service-account email with "Make changes to events" → create Resend account → API key → set `ADMIN_EMAIL`/`FROM_EMAIL`); local testing via `vercel dev`; note that functions live in `web/api/` with re-export shims in `api/` so both Vercel Root Directory configurations work; known limitations (no availability check, no customer Google invite without Workspace domain-wide delegation).

- [ ] **Step 3: Full verification.** From repo root: `pnpm ci` → typecheck, lint, test, build all green.

- [ ] **Step 4: Commit** — `docs: booking/contact backend setup guide and env templates`.

- [ ] **Step 5: End-to-end (requires user credentials — document, don't block):** with the six env vars set, run `npx vercel dev` and submit both forms; verify the calendar event appears on the clinic calendar and two admin emails arrive. This is the user's acceptance step.
