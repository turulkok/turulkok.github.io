# Maintenance

## Approve and publish a project

Keep the original CV and private project register outside the repository. Use project IDs in private correspondence. Confirm identity, ownership, contribution, product boundaries and project state. Mark the description, name, logo, live link, source link, visual, architecture and outcomes independently. Verify submitted links for accessibility and relevance. A reachable URL supplies evidence. Display permission is a separate approval.

Copy only the approved details into `src/content/projects.ts`. Use a stable URL-safe slug. Supply EN and TR title, summary, problem, solution and contribution. Optional fields each require an approval annotation. For a single demo use `live`. For an ecosystem use `sites` with a distinct bilingual label, approved HTTPS URL and technology stack for each entry. Anonymous studies must omit identifying links, client names and logos. Review text and diagrams for identifiers. For link-only approval, use `approved-link-only` with separately approved `linkLabel` and `live` fields. Image imports should point to approved files under `src/`. Astro copies `public/` directly into the build.

Update the private register when permission changes. Remove the corresponding public field or exclude the project from publication in the source, then rebuild and inspect the artifact. Keep drafts and revoked details outside the checkout.

## Diagram

Add a conceptual map to `src/content/diagrams.ts` and attach it with the approved `diagram` field. Write both locale descriptions and both labels for every node. Use a node kind to distinguish input, processing, storage, interface or output. The `next` list uses one-based destination numbers in node order. Include feedback edges only where they clarify the approved flow. Verify the rendered labels, flow and accessibility at desktop and mobile widths.

Update approved aggregate experience and résumé material in the shared content layer. Put only approved work email and professional profiles in the contact list. Translate body copy, captions, link labels and image text alternatives in the same change. Quantitative outcomes require evidence and specific approval.

## Education and research

Edit approved education and research collaboration copy in `src/content/academic.ts`. Keep the displayed dates and credential status synchronized in both languages. The site presents Computer Programming as the associate degree field. Use the official diploma designation for formal credential verification. The Physics entry represents ongoing undergraduate studies and does not generate a completed credential in structured data.

Use separate approved `researchContext` and `reference` fields on a case study. State a program and support period as context for the research team’s work. Verify paper URLs and attribute each paper and institutional role to its author. Keep registry records, personal academic identifiers, private documents, program budgets and unapproved logos out of source and output. Verify both case-study destinations and check the localized citation, qualifiers and metadata in the production build.

## Verify

Run `npm ci`, `npm run check`, `npm run lint`, `npm test` and `npm run audit:build`. The test script builds both profiles. Review 360, 390, 768, 1024, 1440 and 1920px widths. Verify new case-study URLs by opening and refreshing both languages. Open each approved external link separately for a live reachability check. Run Lighthouse against production output when available. Inspect the new public file list and generated metadata for private information before approval.

For the local privacy audit, set `PRIVATE_REGISTER_PATH` to the private evidence register and `PRIVATE_DENYLIST_PATH` to private identifiers that must stay outside the build. Use `PRIVATE_CV_PATH` to compare against CV contact values except those explicitly approved in the audit allowlist. Update the allowlist only when publication permissions change. The build audit reports the affected output path without printing private values.

The approved public GitHub identity is `https://github.com/turulkok-student`. The deployment repository is `turulkok/turulkok.github.io`. Keep those roles separate in contact links, structured data and Pages configuration.

## Release

The owner reviews the working tree, stages the project, creates the commit and pushes the branch manually. After the reviewed changes land on `main`, open the correct repository’s **Settings → Pages** and choose **GitHub Actions** as the publishing source if necessary. In **Actions → Portfolio checks and Pages → Run workflow**, select `main` and enable `publish` only for the approved release. The workflow checks the origin and uploads the production output. When it succeeds, verify both live homepages, at least one case-study refresh per language, the sitemap and the 404 page.
