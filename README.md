# Aniruddha Mandal — portfolio

The Next.js website is implemented in this folder, based on the graphite-and-lime design. It includes a new monochrome striped-shirt/glasses portrait, Relaydesk and GlamSheet artwork, skills, career timeline, mobile navigation, GSAP motion and a small optional Three.js enhancement.

## Run locally

Use Node.js 22.13+ or Node 24 LTS.

    npm ci
    npm run dev

Open http://localhost:3000.

    npm run lint
    npm run typecheck
    npm run build
    npm start

## Continue from another Codex account

Read CONTINUE-PROMPT.txt, docs/IMPLEMENTATION.md, docs/BUILD-STATUS.md and design-qa.md.

Visual verification is incomplete: the user stopped Computer Use before the full screenshot comparison and interaction checks could finish. Do not describe visual QA as passed. The website has not been deployed. Backend integration remains a later task.

## Edit content

- src/data/portfolio.ts: public skills, career history, projects and contact link.
- src/app/page.tsx: page sections.
- src/app/globals.css: styling and responsive layout.
- public/images/: current website artwork and portrait.
- assets/portraits/aniruddha-original.png: unchanged user photo.
- source/profile.json: factual evidence and missing information.

The project previews are generated illustrative artwork, labelled on the website. The current portrait is an AI edit preserving shirt/glasses and identity as closely as possible; review against the original before publication. Contact uses the supplied LinkedIn URL. No email, résumé or GitHub destination was invented.

## Design history

- DESIGN-GALLERY.html: static mockups from before implementation.
- docs/DESIGN-SPEC.md: design specification.
- docs/HANDOFF.md: historical context; implementation notes supersede its design-only status.
- docs/CONVERSATION-SUMMARY.md: conversation summary.
- docs/REFERENCES.md: research links.
- designs/archive/: earlier rejected concepts.

The LinkedIn source screenshot includes account UI and other people. It stays outside public/ and is not deployed.


## Latest update: multipage portfolio

Read docs/MULTIPAGE-UPDATE.md first. The site now has Home, Work, six project-detail pages, About, Resume and Contact. GitHub and email are added. The requested terminology is absent from website copy. A one-page resume is available at public/resume/Aniruddha-Mandal-Resume.pdf, with preview/download/print options on /resume. Work includes category filters and search; About includes skill filters and expandable roles. Contact creates a reviewable email draft rather than sending via a backend.

Run node scripts/check-site.mjs after starting the local server to verify all pages, image assets, PDF delivery, links and copy rules. The resume generator is scripts/build-resume.py. Earlier limitations about missing email/GitHub/resume are superseded by this update.
