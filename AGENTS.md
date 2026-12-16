# Portfolio development

Target repository: https://github.com/turulkok/turulkok.github.io

Pages origin: https://turulkok.github.io/

Build an English-first software engineering portfolio for Tuğrul Şahin Kök. B2B SaaS, backends, automation, and research software connect commercial workflow delivery with scientific computing.

- Stack: Node 24, npm lockfile, Astro static output, TypeScript, Tailwind, Lucide, Playwright and axe. The production site runs without a server.
- Architecture: keep locale copy and public entries in `src/content`; share Astro components across root and `/tr/` routes. Serve directory-index URLs from GitHub Pages at the root.
- Use the portfolio skills in `.agents/skills/` for strategy, case studies, design, updates and audits. See `docs/SKILLS.md` for the two reviewed upstream skills.
- Follow the graphite and light-green editorial design in `docs/DESIGN_SYSTEM.md`. Keep navigation, focus, motion and type accessible.
- Translate changes together. English is the default. Set HTML language and matching alternate URLs for every indexable route.
- Keep the original CV, permissions ledger, contacts awaiting approval, project IDs, and client drafts outside the checkout. Keep private files out of code, assets, metadata and output. Check tracked files as well as ignore rules.
- Publish only individually approved fields, including names, logos, links, visuals, roles, architectures and outcomes. Never infer approval from a public URL. Preserve language parity and verify links and claims.
- Keep ongoing studies distinct from completed credentials. Describe research software contributions, program support, and cited scholarly work with separate attribution. Keep researcher profile records, identifiers and academic documents private.
- Run checks, lint, production and review builds, Playwright, the output audit and visual QA after relevant changes. Check the six documented viewport widths.
- Do not commit, push, merge, deploy or change remote settings. The owner performs Git operations. Deployment needs separate explicit approval and a manually dispatched workflow on reviewed main.
