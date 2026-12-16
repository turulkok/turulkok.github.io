import { bilingual as t, type Diagram, type DiagramNode } from "./model";

function node(kind: DiagramNode["kind"], en: string, tr: string, ...next: number[]): DiagramNode {
  return { kind, label: t(en, tr), next };
}

// Connections use one-based node numbers. Feedback paths can point to earlier nodes.
export const diagrams = {
  trade: {
    description: t(
      "Inquiries enter a relational CRM. Verification and document processing feed a scoring step. Evidence is stored separately. The operator reads the results in the CRM.",
      "Talepler ilişkisel CRM’e alınır. Doğrulama ve belge işleme, puanlamayı besler. Kanıtlar ayrı tutulur. Operatör sonuçları CRM üzerinden inceler.",
    ),
    nodes: [
      node("input", "B2B inquiries and public data", "B2B talepleri ve açık veriler", 2),
      node("process", "Ingestion and validation", "Veri alımı ve doğrulama", 3),
      node("storage", "PostgreSQL · CRM", "PostgreSQL · CRM", 4, 9),
      node("process", "Asynchronous verification", "Asenkron doğrulama", 5, 6),
      node("process", "Public data and compliance checks", "Açık veri ve uyum kontrolleri", 7, 8),
      node("process", "Document analysis", "Belge analizi", 7),
      node("process", "Risk scoring and LLM assistance", "Risk puanlaması ve LLM desteği", 3),
      node("storage", "MongoDB · evidence", "MongoDB · kanıtlar"),
      node("interface", "Operator dashboard", "Operatör paneli"),
    ],
  },
  booking: {
    description: t(
      "Both sites use a shared booking service. Approved reservations trigger calendar creation and email delivery.",
      "İki site de ortak rezervasyon servisini kullanır. Onaylanan rezervasyonlar takvim kaydını ve e-posta gönderimini tetikler.",
    ),
    nodes: [
      node("interface", "Two consulting websites", "İki danışmanlık sitesi", 2),
      node("process", "Shared booking service", "Ortak rezervasyon servisi", 3),
      node("storage", "PostgreSQL · availability and reservations", "PostgreSQL · müsaitlik ve rezervasyon", 4),
      node("interface", "Administrative approval", "Yönetici onayı", 5),
      node("process", "Google Calendar and Meet", "Google Calendar ve Meet", 6),
      node("output", "Email notification", "E-posta bildirimi"),
    ],
  },
  content: {
    description: t(
      "Search signals feed a scheduled generation and quality workflow. Stored content can be released gradually, then discovery metadata and inquiry routing are updated.",
      "Arama sinyalleri planlı üretim ve kalite kontrolünü besler. Saklanan içerik kademeli yayımlanabilir. Ardından keşif meta verileri ve talep yönlendirme akışı güncellenir.",
    ),
    nodes: [
      node("input", "Search and content signals", "Arama ve içerik sinyalleri", 2),
      node("process", "Scheduler", "Zamanlayıcı", 3),
      node("process", "Structured LLM generation", "Yapılandırılmış LLM üretimi", 4),
      node("process", "Content cleaning and quality scoring", "İçerik temizliği ve kalite puanı", 5),
      node("storage", "Multilingual content store", "Çok dilli içerik deposu", 6, 8),
      node("process", "Controlled publication", "Kontrollü yayın", 7, 8),
      node("output", "Sitemap and AI-oriented metadata", "Site haritası ve yapay zekâ odaklı meta veriler"),
      node("output", "Inquiry capture and routing", "Talep toplama ve yönlendirme"),
    ],
  },
  media: {
    description: t(
      "Read-only inputs feed analytical storage and operational state. Analysis is exposed through a local interface and MCP. Rendering feedback returns to analysis.",
      "Salt okunur kaynaklar analitik depoyu ve işlem durumunu besler. Analiz sonuçlarına yerel arayüz ve MCP üzerinden erişilir. Render geri bildirimi analize döner.",
    ),
    nodes: [
      node("input", "Read-only media sources", "Salt okunur medya kaynakları", 2),
      node("process", "Ingestion and quota management", "Veri alımı ve kota yönetimi", 3, 4),
      node("storage", "DuckDB analytics", "DuckDB analitik depo", 5),
      node("storage", "SQLite operational state", "SQLite işlem durumu", 5),
      node("process", "Deterministic analysis", "Deterministik analiz", 6, 7),
      node("interface", "FastAPI dashboard", "FastAPI paneli", 8),
      node("interface", "MCP agent interface", "MCP ajan arayüzü"),
      node("process", "Programmatic video studio", "Programatik video stüdyosu", 9),
      node("output", "GPU rendering", "GPU ile render", 10),
      node("input", "Performance feedback", "Performans geri bildirimi", 5),
    ],
  },
  quant: {
    description: t(
      "Market data passes through adapters and a TTL cache into a framework-independent math core. Django presents the results through charts, reports and Excel exports.",
      "Piyasa verileri adaptörler ve süreli önbellek üzerinden bağımsız matematik çekirdeğine aktarılır. Django sonuçları grafik, rapor ve Excel çıktısı olarak sunar.",
    ),
    nodes: [
      node("input", "Market data providers", "Piyasa verisi sağlayıcıları", 2),
      node("process", "Data adapters and TTL cache", "Veri adaptörleri ve süreli önbellek", 3),
      node("process", "Framework-independent math core", "Bağımsız matematik çekirdeği", 4, 5, 6),
      node("process", "Portfolio and correlation analysis", "Portföy ve korelasyon analizi", 7),
      node("process", "RMT and spectral analysis", "RMT ve spektral analiz", 7),
      node("process", "Monte Carlo and stochastic models", "Monte Carlo ve stokastik modeller", 7),
      node("interface", "Django application", "Django uygulaması", 8, 9),
      node("output", "Interactive visualization", "Etkileşimli görselleştirme"),
      node("output", "Research reports and Excel exports", "Araştırma raporları ve Excel çıktıları"),
    ],
  },
} satisfies Record<string, Diagram>;
