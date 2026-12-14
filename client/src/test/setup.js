import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

beforeEach(() => {
  localStorage.clear();
  document.body.className = "";
  document.documentElement.removeAttribute("data-text-scale");

  Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
    configurable: true,
    value: vi.fn()
  });

  vi.stubGlobal(
    "fetch",
    vi.fn(async (url) => {
      if (String(url).endsWith("/api/suggestions")) {
        return { ok: true, json: async () => ({ suggestions: [] }) };
      }

      if (String(url).endsWith("/api/chat")) {
        return {
          ok: true,
          json: async () => ({
            reply: "Congress shall remain under imperial consideration.",
            imperialFavour: 55,
            nortonDollars: 10,
            banished: false,
            suggestions: []
          })
        };
      }

      return { ok: true, json: async () => ({ status: "online" }) };
    })
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  localStorage.clear();
});
