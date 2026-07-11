import { createClient, type SanityClient } from "@sanity/client";

// CMS is optional: without VITE_SANITY_PROJECT_ID the site serves the fallback
// content from src/content/fallback.ts and makes no network requests.
const projectId = import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined;
const dataset = (import.meta.env.VITE_SANITY_DATASET as string | undefined) || "production";

export const cmsEnabled = Boolean(projectId);

export const sanityClient: SanityClient | null = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: "2025-06-01",
      useCdn: true, // cached CDN reads — fine for public marketing content
    })
  : null;
