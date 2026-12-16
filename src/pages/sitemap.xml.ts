import type { APIRoute } from "astro";
import { projects } from "../content/public";
import { casePath, home, locales, publicProjectList } from "../content/model";
import { isReview } from "../content/site";

export const GET: APIRoute = ({ site }) => {
  const paths = [home("en"), home("tr")];
  for (const project of publicProjectList(projects)) {
    for (const locale of locales) paths.push(casePath(locale, project.slug));
  }
  const entries = !isReview && site ? paths.map((path) => `<url><loc>${new URL(path, site)}</loc></url>`).join("") : "";
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
