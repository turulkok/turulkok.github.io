# Architecture

Astro produces static directory-index HTML at `/`, `/tr/`, and localized case-study paths. Root `404.html` supplies the Pages error route. No SSR adapter, backend, React runtime, forms or service credentials are needed. Astro's image tooling can optimize approved images at build time. A small progressive enhancement observes which section is in view. Native links work without JavaScript.

`src/content/copy.ts` provides the shared typed language data. The static compiler selects approved entries from `src/content/projects.ts`, exported through `src/content/public.ts`. `src/content/model.ts` defines approval fields, URL rules, related website entries, and diagram nodes. Seven case studies produce fourteen language-specific pages. Five conceptual diagrams render as accessible HTML at build time. The review build goes to `.review/` and has noindex and a restrictive robots policy. `dist/` is the only artifact eligible for deployment.

The verified root origin https://turulkok.github.io/ supplies production canonical, hreflang, Open Graph, sitemap and structured data. The Pages workflow uses the root asset path and verifies the configured origin before deployment. The existing live site responds directly on that origin. Public repository metadata reports Pages enabled. The unauthenticated Pages settings endpoint did not disclose the publishing source, and no workflow was tracked on the original main. The owner should verify the current source in repository settings at release time.

The homepages render public education and collaboration copy from `src/content/academic.ts`. Person structured data includes only completed credentials. Case-study WebPage data can carry a research topic and a separate ScholarlyArticle citation whose author is the author of the cited work. Open Graph and Twitter descriptions follow the localized public case summary.

The build job requires repository read access. The separate, manually invoked deployment job is restricted to reviewed main in this repository and requests Pages and OIDC write access. No code change or PR event deploys the site.

## Build dependency audit

The clean lockfile currently resolves Astro 7.5.2 → SVGO 4.1.0 → css-what 7.0.0, both directly from SVGO and via css-select 6.0.0. npm reports four moderate package findings for that chain. The underlying issues are CSS selector delimiter handling and stack exhaustion in parsing and serialization. The vendor fix is css-what 8.1.0. The current versions of Astro and SVGO still resolve the 7.x range. The project keeps the supported dependency ranges and uses authored build inputs. The static site ships no SVG optimizer or arbitrary SVG processing endpoint. [Delimiter advisory](https://github.com/advisories/GHSA-4x64-245j-54h4) · [Parser advisory](https://github.com/advisories/GHSA-2xp8-p559-r942) · [Serializer advisory](https://github.com/advisories/GHSA-9j36-46c5-8qff)
