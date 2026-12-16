import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const production = "http://127.0.0.1:4323";
const canonical = "https://turulkok.github.io";
const cases = [
  { slug: "booking-ecosystem", links: ["https://www.alikok.tr/", "https://www.alikok.net.tr/"], nodes: 6 },
  { slug: "export-web-ecosystem", links: ["https://akoksan.com.tr/", "https://frutakok.com.tr/", "https://agrakok.com.tr/tr", "https://akok.com.tr/"], nodes: 0 },
  { slug: "trade-risk-intelligence", links: [], nodes: 9 },
  { slug: "multilingual-content-automation", links: [], nodes: 8 },
  { slug: "video-intelligence-studio", links: [], nodes: 10 },
  { slug: "econophysics-portfolio-optimization", links: ["https://ekonofizik-django-black.vercel.app/"], nodes: 9 },
  { slug: "sfi-asm-lab", links: ["https://santa-fe-sooty.vercel.app/", "https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/blake.sfisum.pdf"], nodes: 0 },
];

for (const locale of ["en", "tr"]) {
  const prefix = locale === "en" ? "" : "/tr";
  test(`${locale} production lists exactly seven case studies in the approved order`, async ({ page }) => {
    await page.goto(production + prefix + "/");
    const links = await page.locator("#work h3 a").evaluateAll((items) => items.map((item) => item.getAttribute("href")));
    expect(links).toEqual(cases.map(({ slug }) => `${prefix}/work/${slug}/`));
    await expect(page.locator("#experience, #contact")).toHaveCount(2);
  });

  for (const { slug, links, nodes } of cases) {
    test(`${locale} ${slug} route, diagrams, approvals and responsive content`, async ({ page, request }) => {
      const path = `${prefix}/work/${slug}/`;
      const enPath = `/work/${slug}/`;
      await page.setViewportSize({ width: 360, height: 900 });
      expect((await page.goto(production + path))?.status()).toBe(200);
      await page.reload();
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical + path);
      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", canonical + enPath);
      await expect(page.locator('link[rel="alternate"][hreflang="tr"]')).toHaveAttribute("href", canonical + "/tr" + enPath);
      const sitemap = await (await request.get(production + "/sitemap.xml")).text();
      expect(sitemap).toContain(`<loc>${canonical + path}</loc>`);
      expect(await page.locator('main a[href^="https://"]').evaluateAll((items) =>
        items.map((item) => item.getAttribute("href")),
      )).toEqual(links);

      await expect(page.locator(".diagram-node")).toHaveCount(nodes);
      if (nodes > 0) {
        const figure = page.getByRole("figure", { name: locale === "en" ? "System architecture" : "Sistem mimarisi" });
        await figure.scrollIntoViewIfNeeded();
        await expect(figure.locator("figcaption")).not.toBeEmpty();
        await expect(figure.locator(".diagram-next li").first()).toBeVisible();
      }
      if (slug === "export-web-ecosystem") {
        await expect(page.locator(".site-entries article")).toHaveCount(4);
        await expect(page.locator(".site-entries article").first().getByText("Cloudflare Workers")).toBeVisible();
        await expect(page.locator(".site-entries article").last().getByText("Cloudflare Workers")).toHaveCount(0);
      }
      if (slug === "econophysics-portfolio-optimization") {
        await expect(page.getByText(/79 .*300 DPI/)).toBeVisible();
      }
      if (slug === "sfi-asm-lab") {
        await expect(page.locator(".case-intro")).toContainText(locale === "en" ? "Team project" : "Ekip projesi");
      }

      for (const width of [360, 390, 768, 1024, 1440, 1920]) {
        await page.setViewportSize({ width, height: 900 });
        const overflowing = await page.locator(".detail, .diagram-node, .site-entries article").evaluateAll(
          (items) => items.some((item) => item.scrollWidth > item.clientWidth + 1),
        );
        expect(overflowing, `Width ${width}`).toBe(false);
      }
      await page.setViewportSize({ width: 390, height: 844 });
      const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
      expect(audit.violations).toEqual([]);
    });
  }
}
