import { describe, expect, it } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { useBlogPosts, useFaqs, useProgram, usePrograms, useTestimonials } from "./useContent";
import {
  fallbackFaqs,
  fallbackPosts,
  fallbackPrograms,
  fallbackTestimonials,
} from "@/content/fallback";
import { cmsEnabled } from "@/lib/sanity";

// In the test environment VITE_SANITY_PROJECT_ID is unset, so every hook must
// serve the fallback content without any network access.

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe("useContent hooks (CMS not configured)", () => {
  it("has the CMS disabled without VITE_SANITY_PROJECT_ID", () => {
    expect(cmsEnabled).toBe(false);
  });

  it("usePrograms serves the fallback programs", async () => {
    const { result } = renderHook(() => usePrograms(), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(fallbackPrograms);
  });

  it("useProgram finds a program by slug", async () => {
    const { result } = renderHook(() => useProgram("iv-therapy"), { wrapper: createWrapper() });
    await waitFor(() =>
      expect(result.current.data?.title).toBe("IV Therapy & Precision Supplementation"),
    );
    expect(result.current.data?.benefits.length).toBeGreaterThan(0);
    expect(result.current.data?.includes.length).toBeGreaterThan(0);
  });

  it("useProgram returns null for an unknown slug once loaded", async () => {
    const { result } = renderHook(() => useProgram("does-not-exist"), {
      wrapper: createWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toBeNull();
  });

  it("useBlogPosts serves the fallback posts", async () => {
    const { result } = renderHook(() => useBlogPosts(), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(fallbackPosts);
  });

  it("useTestimonials serves the fallback testimonials", async () => {
    const { result } = renderHook(() => useTestimonials(), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(fallbackTestimonials);
  });

  it("useFaqs serves the fallback FAQs", async () => {
    const { result } = renderHook(() => useFaqs(), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(fallbackFaqs);
  });
});
