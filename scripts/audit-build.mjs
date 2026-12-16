import { readdir, readFile, stat } from "node:fs/promises";
import { join, extname } from "node:path";

const publicRoot = "dist";
const textExtensions = new Set([".html", ".css", ".js", ".mjs", ".json", ".xml", ".txt", ".svg"]);
const prohibited = [/master.cv/i, /private portfolio planning/i, /layout-preview/i, /Tugrul-Sahin-Kok-Master-CV/i,
  /https?:\/\/github\.com\/turulkok(?=\/?(?:["'<\s]|$))/i, /turulkok-student\.github\.io/i];
const approvedCvValues = new Set(["tugkok@gmail.com", "https://github.com/turulkok-student", "https://www.linkedin.com/in/turulkok/"]);
const cvPath = process.env.PRIVATE_CV_PATH;
const registerPath = process.env.PRIVATE_REGISTER_PATH;
const sensitive = cvPath
  ? (await readFile(cvPath, "utf8")).split(/\r?\n/).filter((line) => /^(Email|Phone|LinkedIn|GitHub): /i.test(line))
      .map((line) => line.slice(line.indexOf(": ") + 2).trim()).filter((value) => value && !approvedCvValues.has(value))
  : [];
if (registerPath) {
  const register = await readFile(registerPath, "utf8");
  sensitive.push(...register.split(/\r?\n/).filter((line) => line.startsWith("| P") && line.length > 120));
}
const denylistPath = process.env.PRIVATE_DENYLIST_PATH;
if (denylistPath) {
  sensitive.push(...(await readFile(denylistPath, "utf8")).split(/\r?\n/).map((line) => line.trim()).filter(Boolean));
}
const anonymous = new Set(["trade-risk-intelligence", "multilingual-content-automation", "video-intelligence-studio"]);
const publicHosts = /(?:alikok\.(?:net\.)?tr|akoksan\.com\.tr|frutakok\.com\.tr|agrakok\.com\.tr|akok\.com\.tr|santa-fe-sooty\.vercel\.app|ekonofizik-django-black\.vercel\.app)/i;
const secrets = /-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----|(?:ghp_|github_pat_|sk-proj-)[A-Za-z0-9_-]{18,}|postgres(?:ql)?:\/\/[^\s"'<>]+@/;

async function walk(folder) {
  const files = [];
  for (const dirent of await readdir(folder, { withFileTypes: true })) {
    const path = join(folder, dirent.name);
    if (dirent.isDirectory()) files.push(...await walk(path));
    else if (dirent.isFile()) files.push(path);
    else throw new Error("Unexpected output entry type.");
  }
  return files;
}
for (const path of ["index.html", "tr/index.html", "404.html", "robots.txt", "sitemap.xml", "favicon.svg", "social.png"]) await stat(join(publicRoot, path));
const files = await walk(publicRoot);
for (const file of files) {
  if (/(?:^|[/\\])(?:[.]private|[.]git|assets)(?:[/\\]|$)|[.]map$|[.]pdf$|master.cv/i.test(file)) {
    throw new Error(`Unexpected artifact path: ${file}`);
  }
  if (!textExtensions.has(extname(file))) continue;
  const content = await readFile(file, "utf8");
  if (prohibited.some((pattern) => pattern.test(content)) || secrets.test(content) || sensitive.some((value) => content.includes(value))) {
    throw new Error(`Possible private or review-only content in ${file}`);
  }
  const slug = file.split(/[/\\]/).at(-2);
  if (slug && anonymous.has(slug) && (
    publicHosts.test(content) ||
    /<a\b[^>]+href="(?:https?:|mailto:)/i.test(content) ||
    (slug === "trade-risk-intelligence" && /\b(Google Gemini|Groq)\b/i.test(content))
  )) throw new Error(`Identifying link or private provider in anonymous output: ${file}`);
}
const social = await readFile(join(publicRoot, "social.png"));
if (social.toString("hex", 0, 8) !== "89504e470d0a1a0a" || social.readUInt32BE(16) !== 1200 || social.readUInt32BE(20) !== 630) {
  throw new Error("Social card must be a 1200 × 630 PNG.");
}
console.log(`Audited ${files.length} production files${sensitive.length ? " against local private comparison values" : ""}.`);
