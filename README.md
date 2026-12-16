# Tuğrul Şahin Kök — Developer Portfolio

**Full-Stack Software Engineer**

B2B SaaS · AI Automation · Research Software

[Live portfolio](https://turulkok.github.io/)

## About

I've worked as an independent freelance software developer since graduating in 2020 (**2020 – Present**). I build business applications, backend integrations, and automation workflows. My computer programming education and ongoing undergraduate physics studies also inform my work in research software, numerical modeling, and scientific visualization.

## Portfolio preview

[![Desktop view of the English portfolio with a section navigation sidebar and an introduction to the developer's work](docs/assets/portfolio-desktop.jpg)](https://turulkok.github.io/)

## Features and stack

The portfolio is a static, responsive site in English and Turkish. It includes seven bilingual case studies spanning commercial software and scientific research, with accessible architecture diagrams where relevant. Canonical and alternate-language URLs, a sitemap, social sharing metadata, and a custom 404 are generated at build time.

The site uses **Astro, TypeScript, Tailwind CSS, and Lucide**. **Playwright and axe** cover browser behavior and accessibility. **GitHub Actions** runs the checks and prepares the static artifact for **GitHub Pages**.

## Project structure

```text
src/
  components/        Shared portfolio and case-study components
  content/           Localized copy, approved project data, and diagram definitions
  layouts/           Shared page shell and metadata
  pages/             English, Turkish, and case-study routes
  styles/            Design tokens and responsive styles
public/              Favicon and social sharing assets
tests/               Browser and accessibility checks
docs/                Architecture, maintenance, and README assets
.github/workflows/  GitHub Actions checks and Pages release
```

## Local development

Requires Node.js 24 and npm.

```sh
npm ci
npx playwright install chromium
npm run dev
```

Open [English](http://127.0.0.1:4321/) or [Turkish](http://127.0.0.1:4321/tr/).

```sh
npm run check
npm run lint
npm run build
npm run audit:build
npm test
```

Run `npm run preview` to serve the production output in `dist/`. The test command builds both profiles before running Playwright. Use `npm run build:review` followed by `npm run preview:review` for a separate local review build.

## GitHub Pages deployment

The [deployment repository](https://github.com/turulkok/turulkok.github.io) serves the portfolio at [turulkok.github.io](https://turulkok.github.io/). On the reviewed `main` branch, manually run **Portfolio checks and Pages** with **publish** enabled. The workflow runs the checks, verifies the Pages origin, and uploads the static production build. [Maintenance and release details](docs/MAINTENANCE.md)

## Contact

- [tugkok@gmail.com](mailto:tugkok@gmail.com)
- [GitHub · turulkok-student](https://github.com/turulkok-student)
- [LinkedIn](https://www.linkedin.com/in/turulkok/)
- [Portfolio](https://turulkok.github.io/)

The professional GitHub profile and deployment repository intentionally use different accounts.
