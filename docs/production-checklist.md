# Production launch checklist

Everything to prepare for the app to run fully on the production domain, including moving to a different Vercel account. Work top to bottom — items in one section depend on the sections above it.

## 1. Accounts & access you need in hand

- [ ] **GitHub** — the target Vercel account must be able to see `z-mojomoji/vitality-compass` (either it's your own account, or transfer the repo / add the Vercel GitHub App to the org that owns it).
- [ ] **Vercel** — the new account (login credentials, and the team/scope you'll deploy under).
- [ ] **Sanity** — login for the project owner at https://sanity.io/manage (you need the **Project ID**).
- [ ] **Google account of the clinic** — the one whose Google Calendar receives bookings.
- [ ] **Google Cloud** — any Google account can own the Cloud project (https://console.cloud.google.com); it does not have to be the clinic's.
- [ ] **Resend** — account at https://resend.com (free tier: 100 emails/day).
- [ ] **Domain registrar** — login wherever the prod domain is registered (you'll edit DNS records).

## 2. Move to the new Vercel account

1. [ ] In the new account: **Add New → Project → Import** the GitHub repo.
2. [ ] **Root Directory**: leave it at the repo root **or** set it to `web` — both work (that's why there are two `vercel.json` files and why the API functions exist in both `api/` and `web/api/`). Pick one and note it.
3. [ ] Framework preset: Vite is auto-detected; the `vercel.json` build command (`pnpm --filter web build`, output `web/dist`) handles the monorepo when Root Directory is the repo root.
4. [ ] Add **all environment variables** (section 3) *before* the first production deploy.
5. [ ] Delete/pause the project in the **old** Vercel account after the new one is verified, so both aren't fighting over the domain.

## 3. Environment variables (Vercel → Project → Settings → Environment Variables)

Set for **Production** (and Preview if you want test deploys to work end-to-end):

| Variable | Where it comes from |
|---|---|
| `VITE_SANITY_PROJECT_ID` | sanity.io/manage → your project → Project ID |
| `VITE_SANITY_DATASET` | `production` |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | service account JSON key → `client_email` (section 4) |
| `GOOGLE_PRIVATE_KEY` | service account JSON key → `private_key` (paste whole value incl. BEGIN/END lines) |
| `GOOGLE_CALENDAR_ID` | Google Calendar → calendar settings → "Integrate calendar" (often the clinic's email address) |
| `RESEND_API_KEY` | resend.com → API Keys (section 5) |
| `ADMIN_EMAIL` | inbox that receives booking/contact notifications |
| `FROM_EMAIL` | optional — leave unset until the domain is verified in Resend, then e.g. `noreply@yourdomain.com` |

Without `VITE_SANITY_*` the site still works but serves the built-in fallback content instead of CMS content.

## 4. Google Calendar (booking backend)

1. [ ] Google Cloud Console → create a project (e.g. "vitality-compass-prod").
2. [ ] **APIs & Services → Enable APIs** → enable **Google Calendar API**.
3. [ ] **IAM & Admin → Service Accounts → Create** (no roles needed) → **Keys → Add key → JSON** → download.
4. [ ] Copy `client_email` and `private_key` from the JSON into the Vercel env vars. Keep the JSON file somewhere safe and private — it is a credential; never commit it.
5. [ ] In the **clinic's Google Calendar**: Settings → the target calendar → **Share with specific people** → add the service-account email with **"Make changes to events"**.
6. [ ] Same settings page → **Integrate calendar** → copy the **Calendar ID** into `GOOGLE_CALENDAR_ID`.

## 5. Resend (email backend)

1. [ ] Create the account, create an **API key** → `RESEND_API_KEY`.
2. [ ] Set `ADMIN_EMAIL` to the clinic inbox.
3. [ ] Recommended for prod: **Domains → Add domain** (your prod domain) and add the DNS records Resend shows (SPF + DKIM, usually 3 TXT/CNAME records at your registrar). Once verified, set `FROM_EMAIL=noreply@yourdomain.com`. Until then emails come from `onboarding@resend.dev` — fine for testing, spam-prone for real traffic.

## 6. Sanity (CMS)

- [ ] sanity.io/manage → your project → **API → CORS origins** → add `https://yourdomain.com` (and `https://www.yourdomain.com` if used). No credentials needed — reads are public CDN.
- [ ] If the client edits content: deploy the hosted studio (`pnpm --filter studio deploy`) and invite them as a project member (README → "Client handoff").
- [ ] If content hasn't been imported yet: README → "One-time setup" step 4 (`pnpm --filter studio run import:content`).

## 7. Production domain

1. [ ] Vercel → Project → **Settings → Domains** → add `yourdomain.com` (and `www`).
2. [ ] At your registrar, add what Vercel tells you: apex `A` record → `76.76.21.21`, `www` `CNAME` → `cname.vercel-dns.com` (Vercel shows the exact current values — use those).
3. [ ] Wait for DNS + automatic SSL (minutes to a few hours).
4. [ ] Add the final domain to Sanity CORS (section 6) and Resend domain verification (section 5) if you hadn't yet.

## 8. Verify end-to-end (after first prod deploy)

- [ ] Site loads on the prod domain; Programs/FAQ/Testimonials show CMS content (edit something in the studio to confirm it flows through, ~5 min cache).
- [ ] Submit the **Book Consultation** form → event appears on the clinic calendar **and** admin email arrives.
- [ ] Submit the **Contact** form → admin email arrives.
- [ ] Check both emails aren't in spam (they will be less so after Resend domain verification).

## 9. Known gaps to decide on before real traffic (from the code audit)

- [ ] Brand name typos: header says "Jiva Longivity", footer logo "Jiva Longvity" — fix before launch.
- [ ] Footer links `/privacy` and `/terms` lead to 404 — add pages or remove links (the booking form's consent text references the Privacy Policy).
- [ ] Blog cards have no detail page (`/blog/:slug` doesn't exist) — hide the blog or add the page.
- [ ] Contact page shows a "Map placeholder" box — embed Google Maps or remove it.
- [ ] Footer copyright is hardcoded "© 2025".

## Secrets hygiene

Nothing sensitive is (or should ever be) committed to the repo — all credentials live only in Vercel env vars and your password manager: the Google service-account JSON, Resend API key, and account logins.
