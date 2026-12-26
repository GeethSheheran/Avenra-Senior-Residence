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
    ui/                      # Reusable contact button and icons
  config/
    site.ts                  # Brand, navigation links, contact/booking destinations
  features/
    home/
      components/            # Intro loader, hero, discovery section
      content.ts             # Homepage photo content
      home-experience.tsx    # Home-only replay state
      home.module.css        # Scoped home styles and animation timeline
public/
  images/                    # Static image assets
  fonts/                     # Locally hosted fonts
```

`@/*` maps to `src/*`. Add new pages as `src/app/<route>/page.tsx`; the shared header and menu are inherited automatically. Put page-specific components and CSS Modules in `src/features/<feature>/`, and genuinely reusable controls in `src/components/ui/`. Add navigation links in `src/config/site.ts` once the destination exists. Interior pages should allow space for the fixed header using `var(--header-height)`; the homepage intentionally uses a full-bleed hero.

Keep fonts, tokens, resets, and reduced-motion defaults in `globals.css`. Component styling lives beside the relevant component in a CSS Module to avoid affecting future pages. The intro loader runs only on the homepage, and replay does not remount shared navigation.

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

Visual reference: [Aya Sophia Villa / Page Load Animation by AM Design Studio](https://webflow.com/made-in-webflow/website/aya-sophia-hero), [live reference](https://aya-sophia-hero.webflow.io/). Matching photos, logo, and Kapakana font are stored locally from the reference's public assets; Inter and Alata are stored locally from Google Fonts. The supplied SVG Avenra logo is used in the shared header, with Raquel for headings and navigation; reference photography and some placeholder copy remain.

The CSS timeline draws the gold ribbon, reveals four photos in sequence, fills the progress line, closes the photos, then lifts the loader at 4.8 seconds. The navigation is hidden during the loader, then becomes visible; the image-filled title and background come into focus near the end of the intro. The sequence finishes at about 10 seconds. The Replay introduction button below the hero restarts it. Reduced-motion preferences skip the intro and reveal the hero immediately.

The navigation menu, discovery scroll link, and replay button work locally. Book your stay opens the reference hotel's existing booking portal; no authentication or booking backend is implemented in this project. The discovery gallery supplies a destination for the reference's scroll control.

The header is transparent over the hero and turns white after scrolling 32 pixels or when the menu opens. The Contact Us button swaps the label and icon positions on hover/focus. Its destination is centralized in `siteConfig.contactUrl` and still uses the reference contact page until Avenra contact details are supplied.
