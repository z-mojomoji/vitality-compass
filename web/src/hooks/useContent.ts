import { useQuery } from "@tanstack/react-query";
import { format, parseISO } from "date-fns";
import { sanityClient } from "@/lib/sanity";
import {
  fallbackFaqs,
  fallbackPosts,
  fallbackPrograms,
  fallbackTestimonials,
  type BlogPost,
  type FaqItem,
  type Program,
  type Testimonial,
} from "@/content/fallback";

// Content is fetched from Sanity when configured; on any failure — or while the
// dataset is still empty — the hooks silently serve the fallback content so the
// site never renders blank sections.
async function fetchWithFallback<TDoc, TOut>(
  groq: string,
  map: (doc: TDoc) => TOut,
  fallback: TOut[],
): Promise<TOut[]> {
  if (!sanityClient) return fallback;
  try {
    const docs = await sanityClient.fetch<TDoc[]>(groq);
    const mapped = (docs ?? []).map(map);
    return mapped.length > 0 ? mapped : fallback;
  } catch {
    return fallback;
  }
}

const STALE_TIME = 5 * 60 * 1000; // content is editorial — refetch at most every 5 min

interface ProgramDoc {
  title: string;
  slug: string;
  icon?: string;
  short?: string;
  subtitle?: string;
  description?: string;
  benefits?: string[];
  includes?: string[];
  whoIsItFor?: string;
  duration?: string;
}

export function usePrograms() {
  return useQuery<Program[]>({
    queryKey: ["cms", "programs"],
    staleTime: STALE_TIME,
    queryFn: () =>
      fetchWithFallback<ProgramDoc, Program>(
        `*[_type == "program"] | order(sortOrder asc){
          title, "slug": slug.current, icon, short, subtitle,
          description, benefits, includes, whoIsItFor, duration
        }`,
        (d) => ({
          title: d.title,
          slug: d.slug,
          icon: d.icon ?? "activity",
          short: d.short ?? "",
          subtitle: d.subtitle ?? "",
          description: d.description ?? "",
          benefits: d.benefits ?? [],
          includes: d.includes ?? [],
          whoIsItFor: d.whoIsItFor ?? "",
          duration: d.duration ?? "",
        }),
        fallbackPrograms,
      ),
  });
}

export function useProgram(slug: string | undefined) {
  const query = usePrograms();
  return {
    ...query,
    data: slug ? query.data?.find((p) => p.slug === slug) ?? null : null,
  };
}

interface PostDoc {
  title: string;
  slug: string;
  excerpt?: string;
  category?: string;
  readMinutes?: number;
  publishedAt?: string;
}

export function useBlogPosts() {
  return useQuery<BlogPost[]>({
    queryKey: ["cms", "posts"],
    staleTime: STALE_TIME,
    queryFn: () =>
      fetchWithFallback<PostDoc, BlogPost>(
        `*[_type == "post"] | order(publishedAt desc){
          title, "slug": slug.current, excerpt, category, readMinutes, publishedAt
        }`,
        (d) => ({
          title: d.title,
          slug: d.slug,
          excerpt: d.excerpt ?? "",
          category: d.category ?? "",
          readTime: `${d.readMinutes ?? 5} min read`,
          date: d.publishedAt ? format(parseISO(d.publishedAt), "MMM yyyy") : "",
        }),
        fallbackPosts,
      ),
  });
}

interface TestimonialDoc {
  name: string;
  role?: string;
  text: string;
  stars?: number;
}

export function useTestimonials() {
  return useQuery<Testimonial[]>({
    queryKey: ["cms", "testimonials"],
    staleTime: STALE_TIME,
    queryFn: () =>
      fetchWithFallback<TestimonialDoc, Testimonial>(
        `*[_type == "testimonial"] | order(sortOrder asc){ name, role, text, stars }`,
        (d) => ({
          name: d.name,
          role: d.role ?? "",
          text: d.text,
          stars: d.stars ?? 5,
        }),
        fallbackTestimonials,
      ),
  });
}

interface FaqDoc {
  question: string;
  answer: string;
}

export function useFaqs() {
  return useQuery<FaqItem[]>({
    queryKey: ["cms", "faqs"],
    staleTime: STALE_TIME,
    queryFn: () =>
      fetchWithFallback<FaqDoc, FaqItem>(
        `*[_type == "faqItem"] | order(sortOrder asc){ question, answer }`,
        (d) => ({ q: d.question, a: d.answer }),
        fallbackFaqs,
      ),
  });
}
