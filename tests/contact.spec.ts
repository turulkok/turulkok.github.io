import { expect, test } from "@playwright/test";

for (const locale of ["en", "tr"] as const) {
  test(`${locale} shows only the approved professional channels and role`, async ({page}) => {
    await page.goto("http://127.0.0.1:4323" + (locale === "en" ? "/" : "/tr/"));
    await expect(page.locator("#contact a")).toHaveCount(3);
    await expect(page.getByRole("link", {name: "tugkok@gmail.com"})).toHaveAttribute("href", "mailto:tugkok@gmail.com");
    await expect(page.getByRole("link", {name: "GitHub", exact: true})).toHaveAttribute("href", "https://github.com/turulkok-student");
    await expect(page.getByRole("link", {name: "LinkedIn", exact: true})).toHaveAttribute("href", "https://www.linkedin.com/in/turulkok/");
    const role = locale === "en" ? "Independent Full-Stack & Automation Engineer" : "Bağımsız Full-Stack Yazılım ve Otomasyon Geliştiricisi";
    await expect(page.locator("#experience")).toContainText(locale === "en" ? "2020 – Present" : "2020 – Günümüz");
    await expect(page.locator("#experience h3")).toHaveText(role);
    await expect(page.locator("#about .about-text")).toContainText("2020");
    await expect(page.locator("#experience .experience-details li")).toHaveCount(3);
    await expect(page.locator("#contact")).toContainText("Ankara, Türkiye");
    const { ["@graph"]: [person] } = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? "{}");
    expect(person.sameAs).toEqual(["https://www.linkedin.com/in/turulkok/", "https://github.com/turulkok-student"]);
    expect(person.email).toBe("mailto:tugkok@gmail.com");
    expect(person.hasOccupation).toEqual([{
      "@type": "Role",
      startDate: "2020",
      hasOccupation: { "@type": "Occupation", name: role },
    }]);
  });
}
