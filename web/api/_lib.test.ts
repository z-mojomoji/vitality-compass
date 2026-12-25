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
