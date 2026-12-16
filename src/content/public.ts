import { approved as a, bilingual as t, type Contact, type Experience } from "./model";

// Copy only approved public fields here. Keep the CV and review ledger outside this checkout.
export { projects } from "./projects";
export { education, research } from "./academic";
export const location = t("Ankara, Türkiye", "Ankara, Türkiye");
export const availability = t("Remote / Global", "Uzaktan / Global");
export const freelanceStartYear = "2020";
export const experience: Experience[] = [{ startYear: freelanceStartYear, ...a(t({
  title: "Independent Full-Stack & Automation Engineer",
  summary: "Freelance / Contract · Remote / Global",
  responsibilities: [
    "Build B2B SaaS platforms, client portals, and multilingual web products, including the APIs, databases, and integrations behind booking and inquiry workflows.",
    "Develop AI-assisted automation and data pipelines for document processing, browser data collection, and scheduled content workflows.",
    "Build research software, numerical analysis tools, and interactive simulations with testable Python models and scientific visualizations.",
  ],
}, {
  title: "Bağımsız Full-Stack Yazılım ve Otomasyon Geliştiricisi",
  summary: "Freelance / Sözleşmeli · Uzaktan / Global",
  responsibilities: [
    "B2B SaaS platformları, müşteri portalları ve çok dilli web ürünleri geliştiriyorum. Rezervasyon ve talep süreçleri için API, veritabanı ve sistem entegrasyonları kuruyorum.",
    "Belge işleme, tarayıcıdan veri toplama ve zamanlanmış içerik akışları için yapay zekâ destekli otomasyonlar ve veri hatları geliştiriyorum.",
    "Test edilebilir Python modelleri ve bilimsel görselleştirmelerle araştırma yazılımları, sayısal analiz araçları ve etkileşimli simülasyonlar geliştiriyorum.",
  ],
})) }];
export const contacts: Contact[] = [
  a({ kind: "email", label: t("Email", "E-posta"), url: "mailto:tugkok@gmail.com" }),
  a({ kind: "linkedin", label: t("LinkedIn", "LinkedIn"), url: "https://www.linkedin.com/in/turulkok/" }),
  a({ kind: "github", label: t("GitHub", "GitHub"), url: "https://github.com/turulkok-student" }),
];
