import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const widths = [360, 390, 768, 1024, 1440, 1920];
for (const width of widths) {
  for (const locale of ["en", "tr"]) {
    test(`${locale} review composition at ${width}px`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
      page.on("requestfailed", (request) => errors.push(request.url()));
      await page.setViewportSize({ width, height: 950 });
      await page.goto(locale === "en" ? "/" : "/tr/");
      await page.evaluate(() => document.fonts.ready.then(() => null));
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Tuğrul\s*Şahin Kök/);
      await expect(page.locator(".identity")).toHaveCSS("position", width >= 1024 ? "sticky" : "static");
      for (const id of ["about", "expertise", "work", "experience", "capabilities", "contact"]) {
        await expect(page.locator(`#${id}`)).toBeVisible();
      }
      const diagnostics = await page.evaluate(() => {
        const main = document.querySelector("main");
        const identity = document.querySelector(".identity");
        const overlap = main && identity && matchMedia("(min-width:821px)").matches &&
          identity.getBoundingClientRect().right > main.getBoundingClientRect().left;
        return { overflow: document.documentElement.scrollWidth > innerWidth,
          brokenImage: [...document.images].some((image) => !image.complete || !image.naturalWidth),
          overlap };
      });
      expect(diagnostics).toEqual({ overflow: false, brokenImage: false, overlap: false });
      expect(errors).toEqual([]);
    });
  }
}

test("keyboard skip link, active section and contact CTA", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await page.locator(".section-nav").getByRole("link", { name: "Expertise" }).click();
  await expect(page.locator('.section-nav [aria-current="location"]')).toHaveText("Expertise");
  await page.getByRole("link", { name: "Discuss a project" }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator('.section-nav [aria-current="location"]')).toHaveText("Contact");
});

test("localized case study survives direct navigation and refresh", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Multi-Domain Booking & Google Meet Ecosystem", exact: true }).click();
  await expect(page).toHaveURL(/\/work\/booking-ecosystem\/$/);
  await page.getByRole("link", { name: "TR", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Çok Alan Adlı Rezervasyon ve Google Meet Sistemi");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "tr");
  await page.getByRole("link", { name: "Seçili projelere dön", exact: true }).click();
  await expect(page).toHaveURL(/\/tr\/#work$/);
});

for (const path of ["/", "/tr/", "/work/booking-ecosystem/", "/tr/work/trade-risk-intelligence/"]) {
  test(`axe and reduced motion for ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
    const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(audit.violations).toEqual([]);
  });
}

test("custom 404 with recovery links", async ({ page }) => {
  const response = await page.goto("/missing-portfolio-path/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await page.getByRole("link", { name: "Portfolyoya dön" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "tr");
});

test("production metadata, internal links and sitemap", async ({ page, request }) => {
  const origin = "http://127.0.0.1:4323";
  for (const path of ["/", "/tr/"]) {
    await page.goto(origin + path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://turulkok.github.io" + path);
    await expect(page.locator('link[hreflang="en"][rel="alternate"]')).toHaveAttribute("href", "https://turulkok.github.io/");
    await expect(page.locator('link[hreflang="tr"][rel="alternate"]')).toHaveAttribute("href", "https://turulkok.github.io/tr/");
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", "https://turulkok.github.io/social.png");
    expect(JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? "{}")["@graph"]).toHaveLength(2);
    await expect(page.getByText("Layout preview", { exact: false })).toHaveCount(0);
    const links = await page.locator("a[href]").evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute("href")));
    for (const link of new Set(links)) {
      if (!link) continue;
      if (link.startsWith("#")) await expect(page.locator(link)).toHaveCount(1);
      if (link.startsWith("/")) expect((await request.get(origin + link)).ok()).toBeTruthy();
    }
  }
  const sitemap = await (await request.get(origin + "/sitemap.xml")).text();
  expect(sitemap).toContain("<loc>https://turulkok.github.io/tr/</loc>");
  expect(sitemap).not.toContain("layout-preview");
  expect(await (await request.get(origin + "/robots.txt")).text()).toContain("Sitemap: https://turulkok.github.io/sitemap.xml");
  expect((await request.get(origin + "/work/layout-preview/")).status()).toBe(404);
  expect((await request.get(origin + "/social.png")).headers()["content-type"]).toContain("image/png");
});
