<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Design preferences

- Use the shared section-heading tokens for main section titles: desktop 58.128px, mobile (800px and below) 38px; line-height 1.15 (66.8472px / 43.7px), Isidora, sans-serif, weight 300, normal style/variant, color #172A42, transparent background.
- The services “Let’s find the right support” heading is an explicit mobile exception: 36px.
- Center the services hero and support section content on mobile. Keep hero display fonts and smaller card headings distinct from section titles.

## Service pages and SEO

- Use `/services` as the service overview and `/services/[service-id]` for detail pages. Keep service IDs stable and preserve existing overview anchors.
- Source summary data from `src/features/services/content.ts` and detailed content from `service-details.ts`; use `serviceHref` for links.
- Use the confirmed canonical domain `https://avenraseniorcareresidence.com` and the shared `pageMetadata` helper for public pages. Include new indexable pages in the sitemap.
- Keep care content factual. Do not invent addresses, medical credentials, prices, outcomes, ratings, or staff qualifications for SEO or structured data.
