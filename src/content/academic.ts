import { approved as a, bilingual as t, type Education } from "./model";

export const education: Education[] = [
  a({
    status: "ongoing",
    title: t("Undergraduate Studies — Physics", "Lisans — Fizik"),
    institution: t("Ankara University", "Ankara Üniversitesi"),
    period: t("2022–Present", "2022–Devam Ediyor"),
    detail: t("Faculty of Science · Department of Physics", "Fen Fakültesi · Fizik Bölümü"),
  }),
  a({
    status: "completed",
    title: t("Associate Degree — Computer Programming", "Ön Lisans — Bilgisayar Programcılığı"),
    institution: t("Kütahya Dumlupınar University", "Kütahya Dumlupınar Üniversitesi"),
    period: t("2018–2020", "2018–2020"),
    detail: t("Türkiye", "Türkiye"),
    distinction: t("GPA: 3.70/4.00 · High Honors", "Not Ortalaması: 3.70/4.00 · Yüksek Onur"),
  }),
];

export const research = {
  navigation: t("Research & education", "Araştırma ve eğitim"),
  title: t("Research & Scientific Computing", "Araştırma ve Bilimsel Hesaplama"),
  education: t("Education", "Eğitim"),
  introduction: t(
    "I work with researchers to turn mathematical models and research data into reliable, maintainable software. My software engineering experience and ongoing physics studies inform how I build numerical tools, reproducible workflows, interactive simulations, and scientific visualizations.",
    "Araştırmacılarla birlikte matematiksel modelleri ve araştırma verilerini güvenilir, sürdürülebilir yazılımlara dönüştürüyorum. Yazılım mühendisliği deneyimim ve devam eden fizik eğitimim; sayısal analiz araçları, yeniden üretilebilir hesaplama süreçleri, etkileşimli simülasyonlar ve bilimsel görselleştirmeler geliştirmeme yön veriyor.",
  ),
  availability: t(
    "I’m open to freelance and contract software engineering, research software roles, and funded academic collaborations.",
    "Freelance ve sözleşmeli yazılım projelerine, araştırma yazılımı mühendisliği rollerine ve fonlanan akademik iş birliklerine açığım.",
  ),
  cases: [
    { slug: "econophysics-portfolio-optimization", label: t("Econophysics research platform", "Ekonofizik araştırma platformu") },
    { slug: "sfi-asm-lab", label: t("Santa Fe market simulation", "Santa Fe piyasa simülasyonu") },
  ],
  contactAction: t("Discuss a collaboration", "İş birliğini görüşelim"),
};
