# Avenra Senior Residence

Next.js App Router project with TypeScript, Tailwind CSS, and ESLint. The home page recreates the loader and hero from the supplied Aya Sophia screen recording.

## Development

Use Node.js 22 LTS or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Project structure

```text
src/
  app/                       # Routes, shared root layout, metadata, global styles
    layout.tsx               # Wraps every route with SiteShell
    page.tsx                 # Home route
  components/
    layout/                  # Shared header, full-screen navigation, site shell
    ui/                      # Reusable contact/outline buttons and icons
  config/
    site.ts                  # Brand, navigation links, contact/booking destinations
  features/
    home/
      components/            # Intro loader, hero, discovery section
      content.ts             # Homepage photo content
      home-experience.tsx    # Home section composition
      home.module.css        # Scoped home styles and animation timeline
public/
  images/                    # Static image assets
  fonts/                     # Locally hosted fonts
```

`@/*` maps to `src/*`. Add new pages as `src/app/<route>/page.tsx`; the shared header and menu are inherited automatically. Put page-specific components and CSS Modules in `src/features/<feature>/`, and genuinely reusable controls in `src/components/ui/`. Add navigation links in `src/config/site.ts` once the destination exists. Interior pages should allow space for the fixed header using `var(--header-height)`; the homepage intentionally uses a full-bleed hero.

Keep fonts, tokens, resets, and reduced-motion defaults in `globals.css`. Component styling lives beside the relevant component in a CSS Module to avoid affecting future pages. The intro loader runs only on the homepage, and shared navigation persists between pages.

The navigation panel slides down over the full viewport while the header remains above it. Opening locks background scrolling and makes page content inert; Tab remains within navigation, Escape closes it, and focus returns to the toggle. Closing reverses the slide before hiding the panel. Reduced-motion preferences disable transitions.

## Checks and production

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

See the [Next.js App Router documentation](https://nextjs.org/docs/app) for framework guidance.

## Reference and animation

Visual reference: [Aya Sophia Villa / Page Load Animation by AM Design Studio](https://webflow.com/made-in-webflow/website/aya-sophia-hero), [live reference](https://aya-sophia-hero.webflow.io/). Matching photos, logo, and Kapakana font are stored locally from the reference's public assets; Google Sans is hosted locally from the Google Fonts repository, with its license in `public/fonts/google-sans-OFL.txt`. The supplied SVG Avenra logo is used in the shared header, with Raquel for headings and navigation; reference photography and some placeholder copy remain.

The CSS timeline draws the gold ribbon, reveals four photos in sequence, fills the progress line, closes the photos, then lifts the loader at 4.8 seconds. The navigation is hidden during the loader, then becomes visible; the image-filled title and background come into focus near the end of the intro. The sequence finishes at about 10 seconds. Reduced-motion preferences skip the intro and reveal the hero immediately.

## Interior pages and navigation

`src/app/(interior)/` contains `/about`, `/services`, and `/contact`, sharing a white page layout and fixed-header spacing. The route group does not affect URLs. Shared interior styles live in `src/components/sections/interior.module.css`; services reuse the existing service data and cards. Each route supplies its own metadata.

Navigation uses Home, About us, Care & services, and Contact us. Contact buttons open `/contact`, and the homepage Discover more button opens `/about`. Interior headers are white from first render. The homepage introduction image collage stretches to the text column’s height on desktop and stacks on mobile.

The contact page has an accessible enquiry preparation form that validates and copies the message; it does not send or store submissions. Phone, email, address, and a delivery integration are still needed before enquiries can go live. No reference-hotel booking or contact links remain.

## Care and services

The third home section renders all 12 supplied services from `src/features/services/content.ts`. The section and reusable card components live in `src/features/services/components/`, with styles in `services.module.css`. It uses three columns on desktop, two on tablet, and one on mobile, with sentence-case Raquel section headings and Google Sans service titles and body copy. Illustrative Unsplash photographs are hosted locally in `public/images/services/`; photographer credits and source links are recorded in `credits.json` in that folder. These are stock images, not photographs of Avenra residents or facilities. The navigation links to `/services`.

## Service pages and search structure

The services overview at `/services` links to 12 detailed pages at `/services/[slug]`.
The slugs use the existing service IDs, so existing `/services#service-id` links still
work. Homepage service summaries, rotating previews, the overview cards, related
services, breadcrumbs, and the footer link to the detailed pages. Each detail page
is generated at build time, has a descriptive H1, unique introduction and planning
content, service-specific questions, and links to relevant care options. Unknown
service slugs return 404.

- Service summaries and stable slugs: `src/features/services/content.ts`.
- Detailed copy, questions, and related services: `src/features/services/service-details.ts`.
- Shared detail layout: `src/app/(interior)/services/[slug]/page.tsx`.
- Canonical origin: `https://avenraseniorcareresidence.com` in `src/config/site.ts`.
- Metadata helper: `src/lib/seo.ts` supplies self-referencing canonicals, page titles,
  descriptions, Open Graph, and Twitter cards. Changing the origin requires a rebuild.
- `/sitemap.xml` lists the four main routes and all 12 service pages in production.
  No artificial last-modified dates are emitted.
- `/robots.txt` permits crawling and advertises the production sitemap. Development,
  Vercel previews, and deployments with `SITE_NOINDEX=true` have a `noindex` meta tag
  and an empty sitemap. Crawling remains allowed so crawlers can read the noindex tag.
- Organization and WebSite JSON-LD live in the root layout. Detail pages include
  Service and BreadcrumbList data matching their visible content. No invented
  addresses, ratings, prices, staff qualifications, or medical credentials are added.

Before public launch, replace the sample contact details in `src/config/site.ts` with
verified information, review the service copy with Avenra, confirm licensed imagery,
and configure hosting to redirect HTTP and the alternate www hostname to the canonical
HTTPS hostname. After deployment, submit the sitemap in Google Search Console and
inspect a representative service URL. Structured data and a sitemap help describe and
discover the site; they do not guarantee indexing, rankings, or rich results.

References: [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide),
[URL structure](https://developers.google.com/search/docs/crawling-indexing/url-structure),
[sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

### Verify SEO output

Run `npm run build -- --webpack`, then `npm run check:seo`. The check reads the actual
production HTML and verifies all 16 public routes, unique titles and descriptions,
canonicals, one H1 per page, service breadcrumbs and structured data, internal links,
sitemap coverage, and the unknown-service fallback. Run it against an indexable
production build (without `SITE_NOINDEX=true`).
