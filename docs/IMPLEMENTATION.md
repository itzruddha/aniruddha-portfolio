# Implemented portfolio

The Next.js application is now in the project root. This supersedes the earlier handoff's design-only status. The reference images remain in designs/current and originals remain under assets/portraits.

## Run

Use Node.js 22.13 or newer (Node 24 LTS recommended for the installed lint toolchain).

```sh
npm ci
npm run dev
```

Open http://localhost:3000. On Windows, run the bare npm script above; the preview was started directly with `node node_modules/next/dist/bin/next dev --hostname 0.0.0.0 --port 3000` because npm/PowerShell swallowed a forwarded port flag in this environment.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

## Stack and structure

- Next.js App Router, React and TypeScript; Tailwind v4 plus custom CSS design tokens.
- Self-hosted Inter Variable and Space Grotesk Variable through Fontsource packages; no runtime Google Fonts request.
- Phosphor icons, GSAP with ScrollTrigger, and a lazy-loaded Three.js decorative orbit enhancement.
- `src/app/page.tsx`: server-rendered homepage sections.
- `src/app/globals.css`: desktop/mobile design and reduced-motion styles.
- `src/data/portfolio.ts`: public skills, careers, projects and contact destination. Update this file to change content. Raw `source/profile.json` is evidence, not a public import.
- `src/components/site-navigation.tsx`: desktop active-section navigation and mobile disclosure menu.
- `src/components/motion.tsx`: scoped scroll/entry animations with cleanup and reduced-motion support.
- `src/components/orbit.tsx`: optional Three.js enhancement with static image fallback.
- `public/images/`: generated production artwork, including the current monochrome striped-shirt/glasses portrait. The new portrait removes the phone and changes the arms for the editorial composition. Facial identity is an AI interpretation; originals are retained.

## Implemented behaviour

Work/Expertise/Journey/Contact anchors, project links, LinkedIn contact links, mobile menu with Escape dismissal, back-to-top link, GSAP reveals and timeline progress, and a decorative pointer-reactive orbit.

The main page is statically prerendered. The contact destination is the user's real LinkedIn profile. No email form, email delivery, CMS, authentication, user-data API, database or payment flow has been added. Backend integration remains a later task.

## Assets and provenance

The two project images are illustrative generated artwork, clearly labelled on the website. They are not actual product screenshots. The AI Document Assistant is labelled Concept and has no fake demo URL. Roles and dates follow the supplied screenshot. No résumé or GitHub link is displayed because neither was supplied.

The new portrait is a built-in imagegen edit of assets/portraits/aniruddha-original.png: preserve identity, glasses and striped shirt; monochrome editorial treatment; phone removed and arms lowered; transparent background. The project covers and AM orbit were generated to match the charcoal/lime/lavender visual references. See public/images/ASSET-NOTES.md.

## Verification

Read root design-qa.md for the honest current visual-testing state. The first build and type check passed. Chrome rendered the site, and responsive mode displayed the mobile hero and project/skills content. The user pressed Escape to stop Computer Use before the full interaction, screenshot-comparison and responsive QA sequence could finish. No claim of passed visual QA is made.

## Before public deployment

Finish browser QA, compare desktop/mobile screenshots to the references, review the portrait, and supply missing real project screenshots/contact/resume content if desired. Deployment has not been requested or performed.

## Current features and resume

The newer multipage implementation uses the user-supplied GitHub and email. The earlier missing-contact/resume notes above are historical. Resume is generated and available on /resume; additional projects are included in the one-page PDF and HTML resume. Read MULTIPAGE-UPDATE.md and BUILD-STATUS.md for authoritative current routes, interactions and test results.
