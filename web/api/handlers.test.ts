import { beforeAll, describe, expect, it, vi } from "vitest";
import { POST as book } from "./book";
import { POST as contact } from "./contact";

// These run the real handlers offline: env vars are blanked, so external calls
// fail before any network request — exercising the 400/502/honeypot paths.
beforeAll(() => {
  for (const v of [
    "GOOGLE_SERVICE_ACCOUNT_EMAIL",
    "GOOGLE_PRIVATE_KEY",
    "GOOGLE_CALENDAR_ID",
    "RESEND_API_KEY",
    "ADMIN_EMAIL",
  ]) {
    vi.stubEnv(v, "");
  }
});

const post = (handler: (r: Request) => Promise<Response>, body: unknown) =>
  handler(
    new Request("http://localhost/api/x", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );

const validBooking = {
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

describe("POST /api/book", () => {
  it("400 on invalid JSON", async () => {
    expect((await post(book, "{nope")).status).toBe(400);
  });

  it("400 on invalid payload", async () => {
    const res = await post(book, { ...validBooking, email: "bad" });
    expect(res.status).toBe(400);
    expect((await res.json()).error).toMatch(/email/i);
  });

  it("502 when calendar is unreachable (env unset)", async () => {
    const res = await post(book, validBooking);
    expect(res.status).toBe(502);
  });
});

describe("POST /api/contact", () => {
  it("400 on invalid payload", async () => {
    expect((await post(contact, { name: "", email: "a@b.co", message: "hi" })).status).toBe(400);
  });

  it("200 on honeypot hit without sending anything", async () => {
    const res = await post(contact, {
      name: "Spam",
      email: "spam@spam.com",
      message: "buy now",
      company: "SpamCo",
    });
    expect(res.status).toBe(200);
  });

  it("502 when email is unreachable (env unset)", async () => {
    const res = await post(contact, { name: "Jo", email: "jo@example.com", message: "Hello", company: "" });
    expect(res.status).toBe(502);
  });
});
