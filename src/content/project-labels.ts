import { bilingual as t } from "./model";

export const projectLabels = t({
  access: {
    "live-sites": "Live websites", "live-platform": "Live platform", "team-demo": "Live demo · Team project",
    "private-case": "Private case study · NDA", "internal-tool": "Internal tool",
  },
  explore: "Explore the work", sites: "Live websites", visit: "Visit website", demo: "Live demo",
  platform: "Live platform", architecture: "System architecture", stack: "Technology stack",
  highlights: "Engineering details", evidence: "Quality and outcomes",
  reference: "Research reference", readPaper: "Read the paper (PDF)", supportPeriod: "Support period",
  connects: "Flows to", input: "Input", process: "Processing", storage: "Storage", interface: "Interface", output: "Output",
}, {
  access: {
    "live-sites": "Canlı siteler", "live-platform": "Canlı platform", "team-demo": "Canlı demo · Ekip projesi",
    "private-case": "Gizli vaka incelemesi · NDA", "internal-tool": "Kurum içi araç",
  },
  explore: "Projeleri keşfedin", sites: "Canlı siteler", visit: "Canlı site", demo: "Canlı demo",
  platform: "Canlı platform", architecture: "Sistem mimarisi", stack: "Teknoloji yığını",
  highlights: "Mühendislik ayrıntıları", evidence: "Kalite ve sonuçlar",
  reference: "Araştırma kaynağı", readPaper: "Makaleyi okuyun (PDF)", supportPeriod: "Destek dönemi",
  connects: "Veri akışı", input: "Girdi", process: "İşleme", storage: "Depolama", interface: "Arayüz", output: "Çıktı",
});
