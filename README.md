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
