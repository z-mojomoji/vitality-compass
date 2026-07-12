# Vitality Compass

Marketing site for a longevity & wellness clinic: programs, blog, testimonials, FAQ, and consultation booking — with client-editable content via Sanity CMS.

## Repo layout

```
vitality-compass/
  web/       # The website — Vite + React 18 + TypeScript (strict) + Tailwind + shadcn/ui
  studio/    # Sanity Studio — the content editing UI (React 19, deployable to *.sanity.studio)
  .github/   # CI: typecheck + lint + test + build on every push/PR
```

pnpm workspaces; Node 20+. Originally scaffolded with Lovable.

## Quick start

```sh
pnpm install
pnpm dev            # site at http://localhost:8080
pnpm dev:studio     # CMS editor at http://localhost:3333 (needs one-time setup below)
pnpm run ci         # typecheck + lint + test + build — same as CI, run before pushing
```

## Architecture

```
                      ┌────────────────────────────────────┐
   client edits in    │  Sanity Content Lake (hosted, free) │
   Sanity Studio ────▶│  programs / posts / testimonials /  │
   (studio/)          │  faqItems                           │
                      └────────────────┬───────────────────┘
                                       │ read-only CDN API
                                       ▼
   web/src/lib/sanity.ts        client (null if env unset)
   web/src/hooks/useContent.ts  TanStack Query hooks + fallback
   web/src/content/fallback.ts  built-in content, keeps site alive without CMS
   web/src/pages + components   presentation only — no fetch calls in components
```

**Content flow rules:**

- Components never call the CMS directly — they consume `usePrograms` / `useProgram` / `useBlogPosts` / `useTestimonials` / `useFaqs` from `web/src/hooks/useContent.ts`.
- Domain shapes live in `web/src/content/fallback.ts`; CMS documents are mapped to those shapes inside the hooks. Swapping CMS = touching `lib/sanity.ts` + hook query functions only.
- If `VITE_SANITY_PROJECT_ID` is unset, or Sanity is unreachable, or a collection is empty, hooks serve the fallback content. The site never renders blank sections.

## Content Management (Sanity CMS)

Site content — **Programs, Blog posts, Testimonials, and FAQs** — is edited in [Sanity](https://www.sanity.io/) (free tier) via the studio in `studio/`.

### One-time setup

```sh
# 1. Install workspace deps
pnpm install

# 2. Create a free Sanity project: go to https://www.sanity.io/manage,
#    sign up / sign in, "Create project" (name it e.g. "Vitality Compass"),
#    add a dataset named "production" (public), and copy the Project ID.
#    Then authenticate the CLI:
cd studio
pnpm exec sanity login

# 3. Configure env files
#    studio/.env       -> copy from studio/.env.example, set SANITY_STUDIO_PROJECT_ID
#    web/.env.local    -> copy from web/.env.example, set VITE_SANITY_PROJECT_ID

# 4. Import the current site content into the CMS (one command, no retyping)
pnpm run import:content

# 5. Allow the site to read from the API: add CORS origins in
#    https://sanity.io/manage -> your project -> API -> CORS origins:
#    http://localhost:8080 and your production site URL (no credentials needed)
```

### Client handoff

Give your client a hosted editor (no local setup for them):

```sh
pnpm --filter studio deploy   # -> https://<your-name>.sanity.studio
```

Then invite them as a project member at sanity.io/manage. Published edits appear on the site within ~5 minutes (query cache), or on refresh after that.

## Booking & contact backend

Two Vercel serverless functions (zero npm dependencies) power the lead-capture forms:

- `POST /api/book` — validates the Book Consultation submission, creates a 45-minute event on the clinic's Google Calendar (`Asia/Bangkok`), then emails the admin the full details via Resend. If the email fails after the event is created, the booking still succeeds.
- `POST /api/contact` — validates the Contact form submission (with a hidden honeypot field for spam) and emails the admin via Resend.

Handlers live in `web/api/`; the one-line re-exports in root `api/` exist so the functions deploy whether the Vercel project's Root Directory is the repo root or `web` (same reason there are two `vercel.json` files).

### Environment variables

Set these in Vercel → Project → Settings → Environment Variables (locally, in `web/.env.local` when using `vercel dev`):

| Var | Purpose |
|---|---|
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | service account's `client_email` |
| `GOOGLE_PRIVATE_KEY` | service account's `private_key` (paste with literal `\n` or real newlines — both work) |
| `GOOGLE_CALENDAR_ID` | clinic calendar ID (often the calendar's email address) |
| `RESEND_API_KEY` | from https://resend.com/api-keys |
| `ADMIN_EMAIL` | where booking/contact notifications go |
| `FROM_EMAIL` | optional sender; defaults to `onboarding@resend.dev` until you verify a domain in Resend |

### One-time setup

1. Create a Google Cloud project at https://console.cloud.google.com and enable the **Google Calendar API**.
2. Create a **service account** (IAM & Admin → Service Accounts), then create a JSON key for it. Copy `client_email` and `private_key` into the env vars above.
3. In Google Calendar (the clinic's account), open the target calendar's settings → **Share with specific people** → add the service-account email with **"Make changes to events"**. Copy the Calendar ID from "Integrate calendar".
4. Create a free https://resend.com account and an API key. Set `ADMIN_EMAIL`; optionally verify your domain and set `FROM_EMAIL`.
5. Test locally with `npx vercel dev` (plain `pnpm dev` serves the SPA only — form submits will show the error toast).

Known limitations: no availability checking (admin confirms manually, matching the site copy), and the customer does not receive a Google Calendar invite — service accounts can't invite attendees without Google Workspace domain-wide delegation.

## Conventions

- **TypeScript strict** is on — keep it that way; don't add `any` or loosen tsconfig.
- **pnpm only** — do not commit `package-lock.json` / `bun.lock*`.
- **Secrets** live in `.env` files (gitignored); templates in `.env.example`.
- **UI primitives** in `web/src/components/ui` are shadcn-generated — prefer regenerating over hand-editing.
- Run `pnpm run ci` before pushing; CI enforces the same gate.

## Testing

```sh
pnpm test                      # vitest (jsdom + Testing Library)
```

Content hooks are covered in `web/src/hooks/useContent.test.tsx` (fallback behavior). Add tests alongside the code they cover (`*.test.ts(x)` in `src/`).
