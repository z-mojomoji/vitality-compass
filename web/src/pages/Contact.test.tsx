import { describe, expect, it, vi, afterEach } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Contact from "./Contact";

const renderContact = () => render(<Contact />, { wrapper: MemoryRouter });

const fillAndSubmit = () => {
  fireEvent.change(screen.getByLabelText(/name \*/i), { target: { value: "Test User" } });
  fireEvent.change(screen.getByLabelText(/email \*/i), { target: { value: "test@example.com" } });
  fireEvent.change(screen.getByLabelText(/message \*/i), { target: { value: "Hello there" } });
  fireEvent.click(screen.getByRole("button", { name: /send message/i }));
};

afterEach(() => vi.unstubAllGlobals());

describe("Contact form", () => {
  it("posts the form (incl. empty honeypot) to /api/contact and resets on success", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    renderContact();
    fillAndSubmit();

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/contact");
    expect(JSON.parse(init.body)).toEqual({
      name: "Test User",
      email: "test@example.com",
      message: "Hello there",
      company: "",
    });
    await waitFor(() =>
      expect(screen.getByLabelText(/name \*/i)).toHaveValue(""),
    );
  });

  it("keeps the form data when the request fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 502 }));
    renderContact();
    fillAndSubmit();

    await waitFor(() =>
      expect(screen.getByRole("button", { name: /send message/i })).toBeEnabled(),
    );
    expect(screen.getByLabelText(/name \*/i)).toHaveValue("Test User");
  });
});
