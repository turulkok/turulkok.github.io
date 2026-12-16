import { readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const manrope = await readFile("node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2", "base64");
const extended = await readFile("node_modules/@fontsource-variable/manrope/files/manrope-latin-ext-wght-normal.woff2", "base64");
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><style>
    @font-face {font-family: Manrope;src:url(data:font/woff2;base64,${extended}) format("woff2");font-weight:100 900}
    @font-face {font-family: Manrope;src:url(data:font/woff2;base64,${manrope}) format("woff2");font-weight:100 900;unicode-range:U+0000-00FF,U+2000-206F}
    *{box-sizing:border-box}
    body{margin:0;background:#101716;color:#f0f2e8;font-family:Manrope, sans-serif}
    main{border:1px solid #33423d;margin:38px;height:554px;padding:58px 70px;display:flex;flex-direction:column;justify-content:center}
    h1{font-size:88px;font-weight:760;letter-spacing:-.07em;line-height:1.06;margin:0}
    p{color:#d3e7aa;font-size:34px;margin:22px 0 0;font-weight:680}
    small{border-top:1px solid #33423d;margin-top:54px;padding-top:20px;color:#b9c5be;font-size:22px}
  </style><main><h1>Tuğrul Şahin Kök</h1><p>Full-Stack Software Engineer</p><small>B2B SaaS · AI Automation · Python &amp; Data Systems</small></main></html>`);
  await page.evaluate("document.fonts.ready.then(() => null)");
  await page.screenshot({ path: "public/social.png" });
} finally {
  await browser.close();
}
