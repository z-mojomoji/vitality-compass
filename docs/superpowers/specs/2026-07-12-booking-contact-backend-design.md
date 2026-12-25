# Booking → Google Calendar + Contact form → admin email

Date: 2026-07-12 · Status: approved

## Goal

Make the two lead-capture flows real:
1. **Book Consultation** form creates an event on the clinic's Google Calendar and emails the admin the full submission.
2. **Contact page** gets a contact form (it currently has none) that emails the admin.

## Architecture

Frontend-only Vite SPA deployed on Vercel → add two Vercel serverless functions (Node 20, zero runtime dependencies):

- `POST /api/book`
  1. Validate payload server-side (required: fullName, email, phone, contactMethod, date `YYYY-MM-DD`, time `HH:MM`, healthGoal, consent === true; optional: notes). Reject with 400 + `{ error }`.
  2. Get a Google access token: service-account JWT signed with `node:crypto` (RS256), exchanged at `https://oauth2.googleapis.com/token`. Scope `https://www.googleapis.com/auth/calendar.events`.
  3. `POST https://www.googleapis.com/calendar/v3/calendars/{GOOGLE_CALENDAR_ID}/events` — 45-min event (site copy: consultations run 30–45 min), timezone `Asia/Bangkok`, summary `Consultation: <fullName>`, description = all form fields.
  4. Email admin via Resend REST API (`POST https://api.resend.com/emails`) with the same details.
  5. Calendar success + email failure → still 200 (booking is captured; log the email error). Calendar failure → 502 `{ error }`.
- `POST /api/contact`
  1. Validate (required: name, email, message; honeypot field `company` must be empty — if filled, return 200 silently).
  2. Email admin via Resend. Failure → 502.

**Function placement (Vercel root-directory unknown):** real handlers in `web/api/book.ts` and `web/api/contact.ts`; one-line re-export shims in root `api/book.ts` and `api/contact.ts`. Whichever root directory the Vercel project uses, the functions are found — same both-configs pattern as the existing dual `vercel.json`. Shared helpers (validation, Google auth, Resend send) live in `web/api/_lib.ts` (underscore prefix = not routed).

## Environment variables (Vercel project settings; never committed)

| Var | Purpose |
|---|---|
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | service account identity |
| `GOOGLE_PRIVATE_KEY` | service account private key (PEM, `\n`-escaped) |
| `GOOGLE_CALENDAR_ID` | clinic calendar (e.g. `hello@jiva.clinic` or a calendar ID) |
| `RESEND_API_KEY` | Resend API key |
| `ADMIN_EMAIL` | where notifications go |
| `FROM_EMAIL` | Resend sender (defaults to `onboarding@resend.dev` until a domain is verified) |

One-time setup checklist goes in README: create GCP project → enable Calendar API → create service account + JSON key → share clinic calendar with the service-account email ("Make changes to events") → create Resend account + API key → set the six env vars.

## Frontend changes

- `web/src/pages/BookConsultation.tsx` — replace the mock `setTimeout` in `handleSubmit` with `fetch("/api/book", …)`; on non-OK response show destructive toast and **keep the form data**; on success keep the existing success toast + reset.
- `web/src/pages/Contact.tsx` — add a form (name, email, message + hidden honeypot `company`) in the right-hand column above/replacing nothing else, styled like the booking form (`Input`, `Textarea`, `Label`, `Button`, `useToast`), posting to `/api/contact`. Map placeholder stays (out of scope).

## Known limitations (accepted)

- No availability checking; admin confirms manually within 24 h (matches existing site copy).
- No Google invite to the customer (service accounts can't invite attendees without Workspace domain-wide delegation). Customer-confirmation email via Resend is an easy later add.
- Honeypot only for spam; add a rate limit or turnstile if spam appears.

## Testing

- Vitest unit tests for the validation functions (pure, in `_lib.ts`).
- `pnpm ci` (typecheck + lint + test + build) green.
- End-to-end: `vercel dev` (or deployed preview) with real env vars — submit both forms, verify calendar event + admin emails. Requires user's credentials; documented, not automated.
