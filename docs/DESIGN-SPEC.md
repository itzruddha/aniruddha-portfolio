# Design and motion specification

## Working direction

Personal portfolio for Aniruddha Mandal, with six years of full-stack experience and AI application work. The site should help a hiring manager understand experience and a freelance client understand capabilities.

The current PNGs are visual direction references. Their pixels are not a complete responsive specification. Rebuild as semantic HTML/CSS/components; do not flatten the website into an image.

## Visual system

- Background: #111213; foreground: #F2F3ED; accent: #D5FF5F.
- Muted charcoal surfaces and thin borders; occasional lavender in GlamSheet artwork.
- Bold contemporary sans-serif headings, a readable sans-serif body, sparing monospace labels. Check font licenses and available weights.
- Large name and intentional asymmetry. No serif headlines, persistent resume sidebar, oversized SaaS feature grid, or generic sales copy.
- Portrait is central to identity; use an approved original photo in production.
- Desktop floating compact navigation: Work, Expertise, Journey, Contact. Resume only when a real file exists.

## Page flow

1. Personal hero: name, Full-stack Developer / AI Application Developer, portrait, Kolkata, six years, work and contact actions.
2. Main technology strip: Laravel, Next.js, Python, Vue.js, Node.js, PostgreSQL.
3. Selected work: Relaydesk and GlamSheet, with real screenshots and project pages documenting personal contribution, problem, approach and outcome once supplied.
4. Expertise: grouped technologies; emphasize Next.js, Python, PostgreSQL and AI applications without burying the broader stack.
5. Career: four exact positions/dates from profile.json.
6. Education; optional verified certifications.
7. Contact with paths for a role or freelance project, LinkedIn, and other real links once supplied.

## Skill groups

| Group | Confirmed items |
| --- | --- |
| Interfaces | Next.js, Vue.js, JavaScript |
| Backend and APIs | Laravel, PHP, Node.js, Python, REST APIs, PHP Frameworks |
| Data | PostgreSQL, MySQL, MongoDB, phpMyAdmin |
| Cloud and systems | AWS EC2, Ubuntu, CentOS, Cloud Applications |
| AI | AI application development / AI-enabled web applications |

This union is based on the user's messages plus visible screenshot text. It is not an assertion that every LinkedIn skill has been extracted. Do not add proficiency percentages.

## Motion storyboard

- Entry, about 0–0.8s: stagger name/role gently into place; keep first paint readable. Skip animation under reduced motion.
- Hero pointer movement: optional subtle orbit response with Three.js. Keep portrait and text in the DOM.
- Work section: small preview movement on hover/focus; no requirement to hover to read descriptions.
- Timeline: desktop progress line advances as the section scrolls, with each role gaining emphasis. Optional pinning should be short and tested; native vertical reading remains the default on phones.
- Skill groups: lightweight staggered entry, focusable filters only if useful. A rotating skill cloud cannot be the sole accessible list.
- Buttons: short motion/colour feedback; no compulsory custom cursor.
- Footer: simple reveal and keyboard-accessible contact actions.

Use GSAP ScrollTrigger for scroll-linked effects; Three.js for the small orbit scene. Both are planned, not implemented. Avoid stacking animation libraries without purpose.

## Responsive and performance goals

- Desktop: generous type and space, project artwork and copy in broad grids.
- Mobile: readable name scaling, portrait below/beside intro as space allows, one-column work, wrapping skill labels, vertical career timeline.
- Respect prefers-reduced-motion, keyboard navigation, contrast and touch targets.
- Lazy-load optional 3D; reserve layout space and provide static fallback.
- Animate transform/opacity where possible, clean up listeners/GSAP contexts, avoid continuous rendering when off-screen.
- Images need correct dimensions, alt text and optimized formats.
- Keep content separate so a later CMS/database can replace local data without redesign.

## Asset caveats

The project thumbnails are illustrative generated concepts, not actual screenshots. Replace them before claiming product evidence. The homepage portrait is also generated from a small screenshot reference.

No app has been created. Backend, email provider, hosting, domain, analytics and database schema are undecided.

