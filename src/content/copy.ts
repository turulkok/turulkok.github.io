export const name = "Tuğrul Şahin Kök";

export type Locale = "en" | "tr";
export type Localized<T> = Record<Locale, T>;

const capabilityTags = {
  web: ["TypeScript", "React", "Next.js", "Astro", "Tailwind CSS"],
  backend: ["Python", "Django", "FastAPI", "REST APIs", "HTMX"],
  infrastructure: ["PostgreSQL", "MongoDB", "Redis", "DuckDB", "Docker"],
  automation: ["OpenAI SDK", "Google Gemini", "MCP", "Playwright", "Celery"],
  scientific: ["NumPy", "SciPy", "Pandas", "scikit-learn"],
  quality: ["Cloudflare Workers", "Vercel", "GitHub Actions", "pytest", "Vitest"],
};

export const en = {
  role: "Full-Stack Software Engineer",
  scope: "B2B SaaS · AI Automation · Python & Data Systems",
  about: "About", services: "Expertise", work: "Featured work", experience: "Experience",
  capabilities: "Technical capabilities", contact: "Contact",
  skip: "Skip to content", navigation: "Sections", language: "Language",
  hero: "Software that makes complex work", heroEmphasis: "run better.",
  description: "Tuğrul Şahin Kök builds full-stack B2B products, Python backends, AI automation, and scientific research software.",
  pitch: "I build end-to-end software that turns complex business workflows into reliable, automated digital products.",
  aboutText: (year: string) => `I’m an independent software engineer working across web products, backend systems, and data applications. I began freelancing after graduating in ${year}. I build the interfaces people use, the services that run the workflow, and the analysis tools that help teams understand what’s happening.`,
  present: "Present",
  servicesTitle: "From product to pipeline.",
  servicesIntro: "I can take on a complete product workflow or focus on the part of your system that needs the most attention.",
  serviceItems: [
    { title: "Web applications & B2B SaaS", description: "Build booking platforms, multilingual product catalogs, and the tools teams use to manage incoming requests." },
    { title: "Backend, APIs & integration", description: "Connect databases, calendars, and notification services so a workflow stays consistent across multiple sites." },
    { title: "AI automation & workflows", description: "Build document review and content pipelines with scheduled processing, quality checks, and human review." },
    { title: "Data & quantitative analytics", description: "Develop analysis tools, simulations, visualizations, and exports around a testable numerical core." },
    { title: "Research Software & Scientific Computing", description: "Turn mathematical models into tested Python tools, interactive simulations, research dashboards, and publication-ready figures." },
  ],
  capabilityItems: [
    { title: "Full-Stack & B2B SaaS", tags: capabilityTags.web },
    { title: "Backend & API Engineering", tags: capabilityTags.backend },
    { title: "Data & Infrastructure", tags: capabilityTags.infrastructure },
    { title: "AI & Automation", tags: capabilityTags.automation },
    { title: "Scientific Computing & Data Analysis", tags: [...capabilityTags.scientific, "Quantitative Modeling", "Scientific Visualization"] },
    { title: "Cloud & Engineering Quality", tags: capabilityTags.quality },
  ],
  contactTitle: "Let’s talk about your project.",
  contactBody: "Get in touch about a software engineering role, a freelance or contract project, or a scientific computing and funded research collaboration.",
  contactAction: "Discuss a project",
  problem: "Problem", solution: "Solution", contribution: "Contribution", outcome: "Outcome",
  back: "Back to featured work", home: "Back to the portfolio",
  notFound: "Page not found", notFoundBody: "The page you were looking for is unavailable.",
  live: "Live project", source: "Source code",
};

export const tr = {
  role: "Full Stack Yazılım Mühendisi",
  scope: "B2B SaaS · Yapay zekâ otomasyonu · Python ve veri sistemleri",
  about: "Hakkımda", services: "Uzmanlık", work: "Seçili projeler", experience: "Deneyim",
  capabilities: "Teknik yetkinlikler", contact: "İletişim",
  skip: "İçeriğe geç", navigation: "Bölümler", language: "Dil",
  hero: "Karmaşık iş süreçlerini", heroEmphasis: "kolaylaştıran yazılım.",
  description: "Tuğrul Şahin Kök, B2B ürünler, Python arka uç servisleri, yapay zekâ otomasyonu ve bilimsel araştırma yazılımları geliştiriyor.",
  pitch: "Karmaşık iş süreçlerini güvenilir, otomatik dijital ürünlere dönüştüren uçtan uca yazılımlar geliştiriyorum.",
  aboutText: (year: string) => `Web ürünleri, arka uç sistemleri ve veri uygulamaları geliştiren bağımsız bir yazılım mühendisiyim. ${year} yılında mezun olduktan sonra freelance yazılım geliştirmeye başladım. İnsanların kullandığı arayüzleri, iş akışlarını yürüten servisleri ve ekiplerin sonuçları değerlendirmesine yardımcı olan analiz araçlarını bir araya getiriyorum.`,
  present: "Günümüz",
  servicesTitle: "Üründen veri hattına.",
  servicesIntro: "Bir iş akışını uçtan uca geliştirebilir ya da sisteminizin en çok geliştirmeye ihtiyaç duyan bölümüne odaklanabilirim.",
  serviceItems: [
    { title: "Web uygulamaları ve B2B SaaS", description: "Rezervasyon platformları, çok dilli ürün katalogları ve ekiplerin gelen talepleri yönettiği araçlar geliştiriyorum." },
    { title: "Arka uç, API ve entegrasyon", description: "Veritabanı, takvim ve bildirim servislerini bağlayarak birden fazla sitedeki iş akışının tutarlı çalışmasını sağlıyorum." },
    { title: "Yapay zekâ otomasyonu ve iş akışları", description: "Zamanlanmış işleme, kalite kontrolü ve insan denetimi içeren belge inceleme ve içerik akışları geliştiriyorum." },
    { title: "Veri mühendisliği ve nicel analiz", description: "Test edilebilir bir sayısal çekirdek üzerinde analiz araçları, simülasyonlar, görselleştirmeler ve dışa aktarım işlevleri geliştiriyorum." },
    { title: "Araştırma Yazılımları ve Bilimsel Hesaplama", description: "Matematiksel modelleri test edilmiş Python araçlarına, etkileşimli simülasyonlara, araştırma panellerine ve yayına uygun bilimsel grafiklere dönüştürüyorum." },
  ],
  capabilityItems: [
    { title: "Full-Stack ve B2B SaaS", tags: capabilityTags.web },
    { title: "Backend ve API Mühendisliği", tags: capabilityTags.backend },
    { title: "Veri ve Altyapı", tags: capabilityTags.infrastructure },
    { title: "Yapay Zekâ ve Otomasyon", tags: capabilityTags.automation },
    { title: "Bilimsel Hesaplama ve Veri Analizi", tags: [...capabilityTags.scientific, "Nicel Modelleme", "Bilimsel Görselleştirme"] },
    { title: "Bulut Teknolojileri ve Kod Kalitesi", tags: capabilityTags.quality },
  ],
  contactTitle: "Projenizi konuşalım.",
  contactBody: "Yazılım mühendisliği pozisyonları, freelance veya sözleşmeli projeler, bilimsel hesaplama ve fonlanan araştırma iş birlikleri için iletişime geçebilirsiniz.",
  contactAction: "Projenizi anlatın",
  problem: "Sorun", solution: "Çözüm", contribution: "Katkım", outcome: "Sonuç",
  back: "Seçili projelere dön", home: "Portfolyoya dön",
  notFound: "Sayfa bulunamadı", notFoundBody: "Aradığınız sayfaya ulaşılamıyor.",
  live: "Projeyi görüntüle", source: "Kaynak kodu",
};

export const copy: Localized<typeof en> = { en, tr };
