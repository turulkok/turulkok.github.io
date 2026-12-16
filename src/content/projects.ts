import { diagrams } from "./diagrams";
import { approved as a, bilingual as t, type Project } from "./model";

export const projects: Project[] = [
  {
    slug: "booking-ecosystem", publication: "approved-public", featured: true, access: "live-sites",
    category: a(t("Full-stack SaaS · Booking · API integration", "Full stack SaaS · Rezervasyon · API entegrasyonu")),
    description: a(t({
      title: "Multi-Domain Booking & Google Meet Ecosystem",
      summary: "Two consulting websites share one booking and administration workflow, from slot holds to calendar invitations and email notifications.",
      problem: "The same availability had to be offered on two independently deployed websites without overlapping reservations or duplicate calendar events.",
      solution: "I built two Next.js sites in a shared npm workspaces monorepo with a common PostgreSQL booking layer. Both sites hold pending reservations for 24 hours. An approved reservation creates a Google Calendar event and a Meet link.",
      contribution: "I implemented shared booking and availability logic, JWT-protected administration, idempotent calendar integration, and Resend/SMTP notifications. The two sites deploy independently to Vercel.",
    }, {
      title: "Çok Alan Adlı Rezervasyon ve Google Meet Sistemi",
      summary: "İki danışmanlık sitesi, saat aralığı ayırmadan takvim daveti ve e-posta bildirimine kadar ortak bir rezervasyon akışını kullanıyor.",
      problem: "Ayrı dağıtılan iki sitenin aynı müsaitlik bilgisini göstermesi, çakışan rezervasyonları ve yinelenen takvim kayıtlarını önlemesi gerekiyordu.",
      solution: "İki Next.js sitesini npm workspaces kullanan ortak bir depoda geliştirdim ve tek bir PostgreSQL rezervasyon katmanına bağladım. Bekleyen talepler ilgili saat aralığını 24 saat tutuyor. Onaylandığında Google Calendar kaydı ve Meet bağlantısı oluşturuluyor.",
      contribution: "Ortak müsaitlik ve rezervasyon mantığını, JWT korumalı yönetimi, yinelenen işlem oluşturmayan takvim entegrasyonunu ve Resend/SMTP bildirimlerini geliştirdim. İki site Vercel üzerinde bağımsız dağıtılıyor.",
    })),
    sites: a([
      { url: "https://www.alikok.tr/", title: t("Consulting site · alikok.tr", "Danışmanlık sitesi · alikok.tr") },
      { url: "https://www.alikok.net.tr/", title: t("Consulting site · alikok.net.tr", "Danışmanlık sitesi · alikok.net.tr") },
    ]),
    technologies: a(t(
      ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Drizzle ORM", "Neon Serverless PostgreSQL", "Google Calendar API", "jose", "bcryptjs", "Resend", "SMTP", "Zod", "npm workspaces", "Vercel"],
      ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Drizzle ORM", "Neon Serverless PostgreSQL", "Google Calendar API", "jose", "bcryptjs", "Resend", "SMTP", "Zod", "npm workspaces", "Vercel"],
    )),
    outcome: a(t("Both sites share slot holds and approval state. The calendar integration can retry without creating a second event.", "İki site saat aralığı kilitlerini ve onay durumunu paylaşıyor. Takvim entegrasyonu yeniden denendiğinde ikinci bir kayıt oluşturmuyor.")),
    diagram: a(diagrams.booking),
  },
  {
    slug: "export-web-ecosystem", publication: "approved-public", featured: true, access: "live-sites",
    category: a(t("B2B web engineering · Edge computing", "B2B web mühendisliği · Edge bilişim")),
    description: a(t({
      title: "Multi-Brand Export & Industrial Web Ecosystem",
      summary: "Four production websites for industrial and export businesses, using Astro and Cloudflare Workers, Next.js and Vercel, or Django according to the workflow.",
      problem: "Four businesses needed distinct product presentations and inquiry paths. Catalogs, multilingual content, email delivery, and integration requirements varied across the sites.",
      solution: "I built two Astro sites on Cloudflare Workers, a multilingual Next.js site on Vercel, and a Django portal for the foreign trade catalog and inquiry flow.",
      contribution: "I developed structured product content and inquiry paths, optimized image delivery where appropriate, and added checks for SEO and inquiry delivery to the agricultural export site.",
    }, {
      title: "Çok Markalı İhracat ve Sanayi Web Ekosistemi",
      summary: "Sanayi ve ihracat odaklı dört canlı site. Her biri kendi iş akışına göre Astro ve Cloudflare Workers, Next.js ve Vercel ya da Django kullanıyor.",
      problem: "Dört işletmenin ürün sunumu ve talep toplama gereksinimleri farklıydı. Katalog, çok dilli içerik, e-posta ve entegrasyon ihtiyaçları siteye göre değişiyordu.",
      solution: "Cloudflare Workers üzerinde iki Astro sitesi, Vercel üzerinde çok dilli bir Next.js sitesi ve dış ticaret kataloğu ile talep akışı için bir Django portalı geliştirdim.",
      contribution: "Ürün içeriğini ve talep akışlarını yapılandırdım, uygun yerlerde görsel sunumunu optimize ettim ve tarım ihracatı sitesinde SEO ile talep iletimini doğrulayan testler ekledim.",
    })),
    architecture: a(t(
      "The two Astro sites use Cloudflare Workers for edge delivery and site-specific integrations. The Next.js site runs on Vercel and uses Nodemailer for email. The Django portal pairs a server-rendered catalog with PostgreSQL and centralized inquiry routing.",
      "İki Astro sitesi edge dağıtımı ve siteye özgü entegrasyonlar için Cloudflare Workers kullanıyor. Next.js sitesi Vercel üzerinde çalışıyor ve e-posta için Nodemailer kullanıyor. Django portalı sunucuda oluşturulan kataloğu PostgreSQL ve merkezi talep yönlendirmeyle birleştiriyor.",
    )),
    sites: a([
      { url: "https://akoksan.com.tr/", title: t("Industrial Group Website", "Sanayi Grubu Websitesi"), summary: t("Edge-deployed site with structured industrial business content and performance optimization.", "Yapılandırılmış sanayi içeriği ve performans optimizasyonuyla edge ortamında çalışan kurumsal site."), technologies: ["Astro 5", "TypeScript", "Tailwind CSS v4", "Cloudflare Workers", "Drizzle ORM", "Neon Serverless PostgreSQL", "Zod"] },
      { url: "https://frutakok.com.tr/", title: t("Agricultural Export", "Tarım Ürünleri İhracatı"), summary: t("Optimized images, edge email delivery, and automated checks for SEO and CRM delivery.", "Optimize edilmiş görseller, edge üzerinden e-posta gönderimi ve SEO ile CRM iletimi için otomatik kontroller."), technologies: ["Astro 5", "Cloudflare Workers", "Neon PostgreSQL", "sharp", "worker-mailer", "node --test"] },
      { url: "https://agrakok.com.tr/tr", title: t("Food & Vegetable Oil Trade", "Gıda ve Bitkisel Yağ Ticareti"), summary: t("Multilingual B2B product and trade website with a full-stack deployment.", "Uçtan uca altyapıya sahip çok dilli B2B ürün ve ticaret sitesi."), technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Neon PostgreSQL", "Nodemailer", "Vitest", "Vercel"] },
      { url: "https://akok.com.tr/", title: t("Corporate Foreign Trade Portal", "Kurumsal Dış Ticaret Portalı"), summary: t("Multilingual product catalog with centralized business inquiry routing.", "Ticari talepleri merkezi olarak yönlendiren çok dilli ürün kataloğu."), technologies: ["Django 5.1", "PostgreSQL"] },
    ]),
  },
  {
    slug: "trade-risk-intelligence", publication: "approved-anonymous", featured: true, access: "private-case",
    category: a(t("Enterprise CRM · Risk intelligence · AI-assisted verification", "Kurumsal CRM · Risk analizi · Yapay zekâ destekli doğrulama")),
    description: a(t({
      title: "Foreign Trade CRM & KYB/OSINT Intelligence",
      summary: "An internal trade CRM brings business inquiries, verification evidence, and risk assessment into one operator workflow.",
      problem: "Inquiries and supporting documents arrived through several channels. Operators needed a consistent way to verify businesses and review the evidence behind risk signals.",
      solution: "I built a Django and HTMX CRM that validates incoming inquiries and runs verification in the background. PostgreSQL stores CRM records and entities. MongoDB keeps less structured evidence and document data.",
      contribution: "I implemented inquiry ingestion, entity management, public business and DNS/WHOIS checks, sanctions screening, PDF analysis with OCR-assisted review, and deterministic scoring with LLM assistance.",
    }, {
      title: "Dış Ticaret CRM’i ve KYB/OSINT Risk Analizi",
      summary: "Ticari talepleri, şirket doğrulama kanıtlarını ve risk değerlendirmesini operatörün tek bir iş akışında inceleyebildiği kurum içi CRM.",
      problem: "Talepler ve belgeler farklı kanallardan geliyordu. Operatörlerin şirket bilgilerini tutarlı biçimde doğrulaması ve risk sinyallerinin dayanaklarını incelemesi gerekiyordu.",
      solution: "Gelen talepleri kontrol eden ve doğrulamayı arka planda yürüten bir Django ve HTMX CRM’i geliştirdim. PostgreSQL CRM kayıtlarını ve şirket bilgilerini, MongoDB ise yapısı değişebilen kanıt ve belge verilerini saklıyor.",
      contribution: "Talep aktarımı, şirket kaydı yönetimi, açık kaynak şirket ve DNS/WHOIS kontrolleri, yaptırım listesi taraması, OCR destekli PDF incelemesi ve LLM destekli deterministik puanlamayı geliştirdim.",
    })),
    technologies: a(t(
      ["Python", "Django 5.1", "HTMX", "PostgreSQL", "MongoDB", "dnspython", "python-whois", "BeautifulSoup4", "Trafilatura", "pypdf", "LLM integration"],
      ["Python", "Django 5.1", "HTMX", "PostgreSQL", "MongoDB", "dnspython", "python-whois", "BeautifulSoup4", "Trafilatura", "pypdf", "LLM entegrasyonu"],
    )),
    outcome: a(t("Operators can examine verification evidence alongside the risk assessment and apply their own judgment.", "Operatörler doğrulama kanıtlarını risk değerlendirmesiyle birlikte inceleyerek nihai kararı verebiliyor.")),
    diagram: a(diagrams.trade),
  },
  {
    slug: "multilingual-content-automation", publication: "approved-anonymous", featured: true, access: "internal-tool",
    category: a(t("AI automation · LLM engineering · B2B content", "Yapay zekâ otomasyonu · LLM mühendisliği · B2B içerik")),
    description: a(t({
      title: "Autonomous Multilingual AI Content & Lead Engine",
      summary: "An internal pipeline generates, evaluates, and gradually publishes industrial B2B content in English, Turkish, and Arabic.",
      problem: "Technical content across languages needed repeatable quality checks, a controlled release schedule, and a way to route business inquiries.",
      solution: "I built a scheduled pipeline that uses search and content signals to propose topics, produces structured LLM output, and scores and cleans the result before publication. Publication updates discovery metadata and supports RFQ capture.",
      contribution: "I implemented multilingual and right-to-left content handling, Celery/Redis scheduling and a lightweight cron alternative, sitemap and llms.txt generation, and cache and webhook integration.",
    }, {
      title: "Otonom Çok Dilli Yapay Zekâ İçerik ve Talep Motoru",
      summary: "İngilizce, Türkçe ve Arapça endüstriyel B2B içerikleri üreten, değerlendiren ve kademeli yayımlayan kurum içi işlem hattı.",
      problem: "Birden fazla dilde teknik içerik üretimi, tekrarlanabilir kalite kontrolleri, denetimli yayın planı ve ticari taleplerin yönlendirilmesini gerektiriyordu.",
      solution: "Arama ve içerik sinyallerinden konu önerileri çıkaran, yapılandırılmış LLM çıktısı üreten ve yayın öncesinde içeriği temizleyip puanlayan planlı bir hat geliştirdim. Yayın süreci keşif meta verilerini güncelliyor ve teklif taleplerinin toplanmasını destekliyor.",
      contribution: "Çok dilli ve sağdan sola içerik desteğini, Celery/Redis zamanlamasını ve hafif cron alternatifini, site haritası ile llms.txt üretimini, önbellek ve webhook entegrasyonlarını geliştirdim.",
    })),
    highlights: a(t(["Search Console and SERP signals inform topic selection."], ["Konu seçiminde Search Console ve arama sonuç sayfası sinyalleri kullanılıyor."])),
    technologies: a(t(
      ["Python", "Django 5.1+", "PostgreSQL", "Celery", "Redis", "Celery Beat", "OpenAI SDK", "Pydantic", "httpx", "BeautifulSoup4", "Markdown", "Cloudflare"],
      ["Python", "Django 5.1+", "PostgreSQL", "Celery", "Redis", "Celery Beat", "OpenAI SDK", "Pydantic", "httpx", "BeautifulSoup4", "Markdown", "Cloudflare"],
    )),
    outcome: a(t("SEO, GEO, and AEO guide discoverability work. Ranking and conversion results remain unverified.", "SEO, GEO ve AEO bulunabilirliği iyileştirmeye yönelik hedefler. Sıralama ve dönüşüm sonuçları doğrulanmış değil.")),
    diagram: a(diagrams.content),
  },
  {
    slug: "video-intelligence-studio", publication: "approved-anonymous", featured: true, access: "internal-tool",
    category: a(t("AI data engineering · MCP · Programmatic media", "Yapay zekâ veri mühendisliği · MCP · Programatik medya")),
    description: a(t({
      title: "Video Intelligence, MCP & Programmatic Studio",
      summary: "One internal platform connects multilingual media analysis, an MCP interface for agents, and programmatic 2D and 3D video rendering.",
      problem: "Media research, analysis, and rendering needed a repeatable workflow that could handle API quotas and sparse data while keeping operational state consistent.",
      solution: "I built read-only ingestion from YouTube Data API, RSS, and yt-dlp into DuckDB analytics and SQLite state. Deterministic analysis is available through a local FastAPI interface and a custom MCP server. A programmatic studio renders video with GPU assistance and feeds performance signals back into the next analysis cycle.",
      contribution: "I developed ingestion and quota monitoring, clustering and pattern analysis, insufficient-data handling, and concurrency controls between analysis and preview. I also built the Remotion/Three.js rendering workflow and its Google Colab GPU path.",
    }, {
      title: "Video Analitiği, MCP ve Programatik Stüdyo",
      summary: "Çok dilli medya analizini, ajanlar için MCP arayüzünü ve programatik 2B/3B video üretimini bir araya getiren kurum içi platform.",
      problem: "Medya araştırması, analiz ve render süreçlerinin; API kotaları ve sınırlı veriyle çalışırken işlem durumunu tutarlı tutan, tekrarlanabilir bir akışa ihtiyacı vardı.",
      solution: "YouTube Data API, RSS ve yt-dlp üzerinden salt okunur veri alımını DuckDB analitiği ve SQLite işlem durumuyla birleştirdim. Deterministik analiz yerel FastAPI arayüzüne ve özel MCP sunucusuna açılıyor. Programatik stüdyo GPU ile video üretiyor ve performans sinyallerini sonraki analiz döngüsüne aktarıyor.",
      contribution: "Veri alımı ve kota takibini, kümeleme ve örüntü analizini, yetersiz veri yönetimini ve analiz ile önizleme arasındaki eşzamanlılık kontrollerini geliştirdim. Remotion ve Three.js render akışını ve Google Colab GPU seçeneğini de oluşturdum.",
    })),
    technologies: a(t(
      ["Python 3.11+", "FastAPI", "Uvicorn", "DuckDB", "SQLite", "scikit-learn", "NumPy", "YouTube Data API v3", "yt-dlp", "MCP", "Remotion", "Three.js", "React Three Fiber", "React", "TypeScript", "Google Colab GPU", "pytest", "ruff"],
      ["Python 3.11+", "FastAPI", "Uvicorn", "DuckDB", "SQLite", "scikit-learn", "NumPy", "YouTube Data API v3", "yt-dlp", "MCP", "Remotion", "Three.js", "React Three Fiber", "React", "TypeScript", "Google Colab GPU", "pytest", "ruff"],
    )),
    outcome: a(t("Deterministic analysis and explicit insufficient-data states reduce unsupported assumptions before media decisions are made.", "Deterministik analiz ve açık yetersiz veri durumları, medya kararları alınmadan önce dayanaksız varsayımları azaltıyor.")),
    diagram: a(diagrams.media),
  },
  {
    slug: "econophysics-portfolio-optimization", publication: "approved-public", featured: true, access: "live-platform",
    category: a(t("Econophysics · Quantitative analytics · Scientific computing", "Ekonofizik · Nicel analiz · Bilimsel hesaplama")),
    researchContext: a({
      label: t("TÜBİTAK 2209-A · Research Software", "TÜBİTAK 2209-A · Araştırma Yazılımı"),
      program: t("TÜBİTAK BİDEB 2209-A University Students Research Projects Support Program", "TÜBİTAK BİDEB 2209-A Üniversite Öğrencileri Araştırma Projeleri Destekleme Programı"),
      period: "2025-1",
    }),
    live: a("https://ekonofizik-django-black.vercel.app/"),
    description: a(t({
      title: "Econophysics & Quantitative Portfolio Optimization",
      summary: "I developed this web-based quantitative platform for an econophysics research team supported through TÜBİTAK 2209-A, giving researchers an accessible way to work with mathematical and financial models.",
      problem: "The research team needed to run and compare portfolio, market structure, stochastic simulation, and valuation models in a shared environment with a numerical core that could be tested independently of the web application.",
      solution: "I separated the math core from Django using Clean Architecture. Market data adapters and a TTL cache feed the numerical models. Django presents the results as interactive charts, six-section research memos, and Excel exports.",
      contribution: "I translated the team’s research requirements and mathematical models into maintainable software. I engineered the independent Python core, integrated market-data providers, and connected numerical implementations to Django, interactive scientific visualizations, and research exports.",
    }, {
      title: "Ekonofizik ve Nicel Portföy Optimizasyonu",
      summary: "TÜBİTAK 2209-A kapsamında desteklenen bir ekonofizik araştırma ekibi için geliştirdiğim bu platform, matematiksel ve finansal modelleri erişilebilir bir web tabanlı araştırma ortamına taşıyor.",
      problem: "Araştırma ekibinin portföy, piyasa yapısı, stokastik simülasyon ve değerleme modellerini ortak bir ortamda çalıştırıp karşılaştırabilmesi gerekiyordu. Sayısal çekirdeğin web uygulamasından bağımsız test edilmesi de önemliydi.",
      solution: "Clean Architecture yaklaşımıyla matematik çekirdeğini Django’dan ayırdım. Veri adaptörleri ve süreli önbellek sayısal modelleri besliyor. Django sonuçları etkileşimli grafikler, altı bölümlü araştırma notları ve Excel çıktılarıyla sunuyor.",
      contribution: "Ekibin araştırma gereksinimlerini ve matematiksel modellerini bakımı yapılabilir bir yazılıma dönüştürdüm. Bağımsız Python çekirdeğini geliştirdim, piyasa verisi sağlayıcılarını entegre ettim ve sayısal hesaplamaları Django, etkileşimli bilimsel grafikler ve araştırma çıktılarıyla birleştirdim.",
    })),
    highlights: a(t(
      ["Mantegna ultrametric distance for correlation-based market structure.", "Random Matrix Theory and Marchenko–Pastur spectral analysis.", "Monte Carlo geometric Brownian motion and stochastic discounted cash flow."],
      ["Korelasyona dayalı piyasa yapısı için Mantegna ultrametrik uzaklığı.", "Rastgele matris teorisi ve Marchenko–Pastur spektrum analizi.", "Monte Carlo geometrik Brown hareketi ve stokastik indirgenmiş nakit akışı."],
    )),
    technologies: a(t(
      ["Python 3.12+", "Django 5/6", "NumPy", "Pandas", "SciPy", "Matplotlib", "Seaborn", "yfinance", "apimoex", "finnhub-python", "openpyxl", "PostgreSQL", "psycopg", "WhiteNoise", "Vercel"],
      ["Python 3.12+", "Django 5/6", "NumPy", "Pandas", "SciPy", "Matplotlib", "Seaborn", "yfinance", "apimoex", "finnhub-python", "openpyxl", "PostgreSQL", "psycopg", "WhiteNoise", "Vercel"],
    )),
    outcome: a(t(
      "Owner-reported evidence includes 79 passing unit tests for the mathematical core, 300 DPI chart rendering, and Excel export support. The portfolio checks cover the case-study page. The platform’s outputs are for research and analysis only.",
      "Proje sahibinin bildirdiği kanıtlar arasında matematik çekirdeğinde geçen 79 birim testi, 300 DPI grafik üretimi ve Excel dışa aktarım desteği yer alıyor. Portfolyo kontrolleri vaka incelemesi sayfasını kapsıyor. Platform çıktıları yalnızca araştırma ve analiz amaçlıdır.",
    )),
    diagram: a(diagrams.quant),
  },
  {
    slug: "sfi-asm-lab", publication: "approved-public", featured: true, access: "team-demo",
    category: a(t("Research visualization · Agent-based simulation", "Araştırma görselleştirme · Ajan tabanlı simülasyon")),
    live: a("https://santa-fe-sooty.vercel.app/"),
    reference: a({
      title: "Building the Santa Fe Artificial Stock Market",
      author: "Blake LeBaron",
      institution: "Brandeis University",
      date: "2002-06",
      dateLabel: t("June 2002", "Haziran 2002"),
      authorNote: t(
        "LeBaron was also an external faculty member at the Santa Fe Institute.",
        "LeBaron aynı zamanda Santa Fe Institute’ta kurum dışı öğretim üyesiydi.",
      ),
      url: "https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/blake.sfisum.pdf",
    }),
    description: a(t({
      title: "SFI-ASM Lab — Artificial Stock Market Simulator",
      summary: "An interactive research visualization and browser simulation developed for a university team, inspired by Blake LeBaron’s 2002 paper on the Santa Fe Artificial Stock Market.",
      problem: "Users needed a way to explore how agent behavior, price formation, and market regimes evolve over time in the Santa Fe model.",
      solution: "Our university team built a browser-based simulation inspired by the model. Interactive charts show how simulated prices, market regimes, and financial time series change as the simulation runs.",
      contribution: "I contributed to the browser-based simulation and visualization as part of the university team.",
    }, {
      title: "SFI-ASM Lab — Yapay Hisse Senedi Piyasası Simülatörü",
      summary: "Blake LeBaron’un 2002 tarihli Santa Fe Yapay Hisse Senedi Piyasası çalışmasından esinlenerek üniversite proje ekibi için geliştirdiğimiz etkileşimli simülasyon ve araştırma görselleştirmesi.",
      problem: "Santa Fe modelinde ajan davranışlarının, fiyat oluşumunun ve piyasa rejimlerinin zaman içindeki değişimini incelemek için etkileşimli bir araç gerekiyordu.",
      solution: "Üniversite ekibimiz modelden esinlenen, tarayıcıda çalışan bir simülasyon geliştirdi. Etkileşimli grafikler simülasyon çalışırken fiyatların, piyasa rejimlerinin ve finansal zaman serilerinin nasıl değiştiğini gösteriyor.",
      contribution: "Üniversite ekibinin bir üyesi olarak tarayıcı tabanlı simülasyona ve görselleştirmeye katkı sağladım.",
    })),
    technologies: a(t(
      ["React 19", "TypeScript", "Vite 6", "Tailwind CSS v4", "Zustand", "TradingView lightweight-charts", "Lucide Icons", "Vitest", "Vercel"],
      ["React 19", "TypeScript", "Vite 6", "Tailwind CSS v4", "Zustand", "TradingView lightweight-charts", "Lucide Icons", "Vitest", "Vercel"],
    )),
    outcome: a(t("The live demo is for academic study of simulated market behavior and for educational use only.", "Canlı demo yalnızca simüle edilmiş piyasa davranışının akademik incelemesi ve eğitim amaçlı kullanım içindir.")),
  },
];
