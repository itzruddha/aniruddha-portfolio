# Multipage portfolio update

## Requested and implemented

- Added the supplied GitHub profile and public email across shared navigation/footer, Contact and Resume content.
- Removed the prohibited term from all website source copy. The audience is still roles and project collaborations.
- Added real routes: /work, /about, /contact, /resume and /work/[slug].
- Expanded to six website projects: Relaydesk, GlamSheet, Hindustan Planet, QuackQuack, Bestpicksfor and Nicobar. Each has its own detail page and live destination.
- Added interactive project category filtering/search/empty/reset states, gentle card tilt, expertise filters, expandable career entries, mobile navigation, route-aware GSAP effects and copy-email controls.
- Added a contact draft form with role/project intent, required fields and browser validation. It creates an encoded mailto draft for the visitor to review and send in their email app. No email is sent by the website, and no backend has been added.
- Added a readable HTML resume, preview toggle, print styles and an actual downloadable one-page, text-based PDF. Resume is generated from supplied facts, without invented project impact or employer responsibilities.

## Resume

- Download: public/resume/Aniruddha-Mandal-Resume.pdf
- Generator: scripts/build-resume.py
- Rebuild: python scripts/build-resume.py (requires reportlab and pypdf; local packages were installed into ignored work/pdfdeps).
- Verified one-page output, required text, no prohibited term, and visually inspected rendered PNG using Poppler.
- Includes six supplied projects, contact links, four employers, grouped skills and education.

## Project descriptions and references

The user identifies these websites as portfolio projects. Descriptions are product overviews from public content, not claims of sole authorship, exact contribution, stack or measured results.

- Hindustan Planet: public title and description read directly over HTTPS; global trade/import/export/market entry and business services.
- QuackQuack.com: public homepage checked, home-improvement quote/discovery comparison site. Do not confuse it with similarly named dating services.
- Bestpicksfor: public title verified, but page only exposes its name in readable HTML. A neutral description is used; detailed story and contributions remain to be supplied.
- Nicobar: public page describes modern India-rooted lifestyle retail and exposes product search, filtering and bag controls. No implementation stack attributed to the user.
- GitHub profile and repository list read through the public GitHub API. Code-lab entries link to actual non-fork repositories with descriptions based on their public descriptions. No repository was assumed to be Relaydesk or GlamSheet source without confirmation.

All generated project covers are explicitly illustrative, not authentic screenshots. Original portrait sources remain outside public/.

## Testing

Use npm run lint, npm run typecheck, npm run build and node scripts/check-site.mjs. The script verifies page responses, supplied links, resume PDF delivery, image availability and prohibited-term absence.

Native Chrome testing confirmed Work navigation, the AI category filter (one Relaydesk result), search empty state, reset back to all results, and the resume preview toggle/embedded PDF. Desktop Work and Resume screens and mobile Contact layout were visually inspected. Coordinate mapping in native responsive emulation made copy-email and some controls unreliable to automate; do not claim a full interaction or visual fidelity pass until remaining tests are completed.

The old design-only handoff and earlier QA documents are historical where they conflict with this update. Preserve the latest functionality when continuing in another account.
