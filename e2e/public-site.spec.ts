import { expect, test } from "@playwright/test";

const KEY_RE = /\bsite\.[a-zA-Z_.]+\b/;
const PAGES = [
  "/", "/about", "/courses", "/courses/std-5", "/courses/std-10", "/gallery", "/gallery?album=events", "/careers",
  "/contact", "/notices", "/faq", "/resources", "/resources?std=6", "/admissions", "/privacy", "/terms",
];

test("every public page renders in English and Hindi", async ({ page }) => {
  for (const lang of ["hi", "en"]) {
    await page.context().addCookies([{ name: "lang", value: lang, url: "http://localhost:3100" }]);
    for (const path of PAGES) {
      const res = await page.goto(path);
      expect(res?.status(), `${path} (${lang})`).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      const text = await page.locator("body").innerText();
      expect(text.match(KEY_RE)?.[0], `untranslated key on ${path} (${lang})`).toBeUndefined();
      if (lang === "hi") expect(text, `${path} should show Hindi`).toMatch(/[ऀ-ॿ]/);
    }
  }
});

test("unknown pages and courses show the playful 404", async ({ page }) => {
  for (const path of ["/no-such-page", "/courses/std-11"]) {
    const res = await page.goto(path);
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  }
});

test("book demo opens WhatsApp + Call; login says coming soon", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Book free demo" }).first().click();
  const sheet = page.getByRole("dialog", { name: "Book a free demo class" });
  await expect(sheet.getByRole("link", { name: "WhatsApp us" })).toHaveAttribute("href", /wa\.me\/919507839747\?text=.*free%20demo/);
  await expect(sheet.getByRole("link", { name: "Call us" })).toHaveAttribute("href", "tel:+919507839747");
  await page.keyboard.press("Escape");

  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByRole("dialog", { name: "Student app coming soon" })).toBeVisible();
});

test("mobile menu groups pages and navigates", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("dialog");
  await menu.getByRole("button", { name: "Courses" }).click();
  await menu.getByRole("link", { name: "Std 7" }).click();
  await expect(page).toHaveURL(/\/courses\/std-7$/);
  await expect(page.getByRole("heading", { level: 1, name: "Std 7" })).toBeVisible();
});

test("FAQ search filters questions; gallery lightbox opens", async ({ page }) => {
  await page.goto("/faq");
  await page.getByRole("searchbox").fill("batch");
  await expect(page.getByRole("button", { name: "How many students are in a batch?" })).toBeVisible();
  await expect(page.getByRole("button", { name: "What are the fees?" })).toHaveCount(0);

  await page.goto("/gallery");
  await page.getByRole("button", { name: "Open photo 2" }).click();
  await expect(page.getByRole("dialog", { name: /2 of/ })).toBeVisible();
});
