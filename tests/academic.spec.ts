import { test, expect } from "@playwright/test";

const origin = "http://127.0.0.1:4323";
const months = ["June 2002", "Haziran 2002"];
const citation = "Building the Santa Fe Artificial Stock Market";

for (const locale of ["en", "tr"] as const) {
  const prefix = locale === "en" ? "" : "/tr";
  test(`${locale} research positioning, ongoing study and earned credential`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1040 });
    await page.goto(origin + prefix + "/");
    await expect(page.locator("#expertise h3").last()).toHaveText(locale === "en"
      ? "Research Software & Scientific Computing" : "Araştırma Yazılımları ve Bilimsel Hesaplama");
    const nav = page.locator(".section-nav a[href='#research']");
    await nav.click();
    await expect(nav).toHaveAttribute("aria-current", "location");
    await expect(page.locator("#research .research-links a")).toHaveCount(2);
    const education = page.locator("#education article");
    await expect(education).toHaveCount(2);
    await expect(education.first()).toContainText(locale === "en" ? "2022–Present" : "2022–Devam Ediyor");
    await expect(education.first()).not.toContainText(/GPA|Not Ortalaması/);
    await expect(education.last()).toContainText("3.70/4.00");
    const person = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? "{}")["@graph"][0];
    expect(person.hasCredential).toHaveLength(1);
    expect(person.hasCredential[0].name).toContain(locale === "en" ? "Computer Programming" : "Bilgisayar Programcılığı");
    expect(person.alumniOf).toHaveLength(1);
    expect(person.alumniOf[0].name).toContain("Kütahya Dumlupınar");
    const capabilities = page.locator(".section-nav a[href='#capabilities']");
    await capabilities.click();
    await expect(capabilities).toHaveAttribute("aria-current", "location");
  });

  test(`${locale} academic case attribution, social metadata and paper citation`, async ({ page }) => {
    await page.goto(origin + prefix + "/work/econophysics-portfolio-optimization/");
    await expect(page.locator(".case-research")).toContainText("2025-1");
    await expect(page.locator(".case-research")).toContainText(locale === "en"
      ? "TÜBİTAK 2209-A · Research Software" : "TÜBİTAK 2209-A · Araştırma Yazılımı");
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", /TÜBİTAK 2209-A/);
    await expect(page.locator('a[href="https://ekonofizik-django-black.vercel.app/"]')).toBeVisible();
    const platform = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? "{}");
    expect(platform["@type"]).toBe("WebPage");
    expect(platform.keywords).toContain("TÜBİTAK 2209-A");

    await page.goto(origin + prefix + "/work/sfi-asm-lab/");
    const reference = page.locator("#research-reference");
    await expect(reference.locator("cite")).toHaveText(citation);
    await expect(reference).toContainText("Blake LeBaron");
    await expect(reference).toContainText("Brandeis University");
    await expect(reference).toContainText(months[locale === "en" ? 0 : 1]);
    await expect(page.locator('a[href="https://santa-fe-sooty.vercel.app/"]')).toBeVisible();
    const simulation = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? "{}");
    expect(simulation.citation.author.name).toBe("Blake LeBaron");
    expect(simulation.citation.name).toBe(citation);
  });
}
