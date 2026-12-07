import { afterEach, describe, expect, it, vi } from "vitest";
import { isPublicMode, isPublicModeBlocked } from "@/lib/site-mode";
import { formatPhone, telHref, whatsappHref } from "@/lib/contact";

afterEach(() => vi.unstubAllEnvs());

describe("public site mode", () => {
  it("is on only when SITE_MODE=public", () => {
    vi.stubEnv("SITE_MODE", "public");
    expect(isPublicMode()).toBe(true);
    vi.stubEnv("SITE_MODE", "");
    expect(isPublicMode()).toBe(false);
  });

  it("blocks app areas but not public pages", () => {
    for (const p of ["/app", "/app/homework", "/staff", "/admin/fees", "/login", "/enquiry", "/dev/ui", "/api/materials/1/open"]) {
      expect(isPublicModeBlocked(p), p).toBe(true);
    }
    for (const p of ["/", "/about", "/courses/std-6", "/applications", "/administer", "/contact"]) {
      expect(isPublicModeBlocked(p), p).toBe(false);
    }
  });
});

describe("contact links", () => {
  it("formats and links the class number", () => {
    expect(formatPhone("9507839747")).toBe("+91 95078 39747");
    expect(telHref("9507839747")).toBe("tel:+919507839747");
    expect(whatsappHref("demo", "hi")).toMatch(/^https:\/\/wa\.me\/919507839747\?text=%E0%A4/);
  });
});
