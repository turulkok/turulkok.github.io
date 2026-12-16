import { expect, test } from "@playwright/test";

const cases = [
  { path: "/", titles: ["Full-Stack & B2B SaaS", "Backend & API Engineering", "Data & Infrastructure", "AI & Automation", "Scientific Computing & Data Analysis", "Cloud & Engineering Quality"], period: "2020 – Present" },
  { path: "/tr/", titles: ["Full-Stack ve B2B SaaS", "Backend ve API Mühendisliği", "Veri ve Altyapı", "Yapay Zekâ ve Otomasyon", "Bilimsel Hesaplama ve Veri Analizi", "Bulut Teknolojileri ve Kod Kalitesi"], period: "2020 – Günümüz" },
];

for (const { path, titles, period } of cases) {
  test(`curated expertise and experience date on ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 900 });
    await page.goto("http://127.0.0.1:4323" + path);
    const expertise = page.locator("#capabilities");
    await expertise.scrollIntoViewIfNeeded();
    await expect(expertise.getByRole("heading", { level: 3 })).toHaveText(titles);
    for (const [index, tag] of ["Astro", "FastAPI", "DuckDB", "MCP", "scikit-learn", "GitHub Actions"].entries()) {
      await expect(expertise.locator("article").nth(index).getByText(tag, { exact: true })).toBeVisible();
    }
    expect(await expertise.evaluate((section) => section.scrollWidth <= section.clientWidth)).toBe(true);
    await expect(page.locator("#experience .role-date")).toHaveText(period);
  });
}
