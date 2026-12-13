# Handoff to the next Codex session

## Objective and authorization

The user wants a realistic, modern personal portfolio for both employment and freelance opportunities. Next.js is the chosen frontend; a backend comes later. User permits Three.js, GSAP and similar tools if they improve the result. They requested image concepts first, rejected two rounds, supplied a LinkedIn screenshot, then asked to save everything in their local folder for another Codex account.

This handoff preserves the latest proposal, not an implemented or deployed website. The most recent request authorized saving this package. Do not interpret it as publication authorization.

## Read order

1. ../README.md
2. ../source/profile.json
3. DESIGN-SPEC.md
4. ../designs/current/01-homepage.png
5. ../designs/current/02-skills-and-career.png
6. CONVERSATION-SUMMARY.md and REFERENCES.md as needed

## Critical factual boundaries

- User states six years. Old LinkedIn About says five; use the user's current figure.
- Direct LinkedIn browsing reached a sign-in wall. Profile facts come from the screenshot, not successful authenticated extraction.
- "Skills (18)" is visible, but the section only expands Cloud Applications and PhpMyAdmin. Headline and job entries expose additional skills. Do not say all 18 LinkedIn skills have been retrieved.
- Three certifications are counted; only two appear. Do not invent the missing one.
- Career dates and exact role titles are in profile.json. Preserve the gap between Dec 2023 and Mar 2024.
- No evidence for "senior", "lead", team size, user counts, revenue or quantified outcomes.
- Public landing-page descriptions are not proof that every feature is implemented.
- Relaydesk is AI/human customer support. One archived image incorrectly calls it workforce/operations software. The CURRENT skills-and-career image corrects this.
- User authorized dummy projects; label them Concept or Demo. AI Document Assistant was proposed, not built.
- The portrait in the generated homepage is an AI interpretation of the small reference photo. Prefer the user's original full-resolution photo for production.
- Do not extract data about other people in the LinkedIn screenshot sidebars into the portfolio.

## Current design

Use the two CURRENT images. Big sans-serif name, personal portrait, monochrome body, lime accents, selected work, grouped capabilities and a chronological career rail. No serif resume template or generic SaaS pitch.

The timeline:
- Oct 2020–Oct 2021: Esyacode Software, Junior PHP Developer.
- Oct 2021–Feb 2022: Ebox Technologies, Web Developer.
- Feb 2022–Dec 2023: Fusion TechLab, Web Developer.
- Mar 2024–Present: Cybergys Technologies, Web Developer.

Education: BCA in Computer Science, Brainware University, Jun 2017–Jul 2020, grade A+.

## Practical implementation approach when requested

- Inspect the current directory before scaffolding; this package currently has no app.
- Use Next.js App Router and TypeScript; Tailwind CSS was proposed, not mandatory.
- Separate profile/content data from components; read source/profile.json as provenance and adapt a clean public subset.
- Keep content readable and navigable without animation.
- GSAP: scoped text reveals, small hover interactions, timeline progress, optional project transitions. Clean up on unmount.
- Three.js: small orbit/AM visual with pointer response. Load only the visual client-side and keep a static fallback.
- Respect reduced motion; use a normal vertical timeline on mobile. Avoid hiding essential content in a canvas.
- Backend later: add contact submission and CMS/database only when requested. Python/PostgreSQL are user skills, not an already-selected backend implementation.
- Use real project screenshots once available, not AI-made previews presented as actual products.
- No GitHub URL, email or résumé was supplied. Do not create working-looking links to invented destinations.
- Verify the finished app with relevant build/lint checks and desktop/mobile browser checks; nothing has been tested yet.

## Skills and plugin history

The user initially invoked the Coding Agent plugin/skill. Its availability check succeeded. The interaction later moved to custom image designs and local handoff. There is no dependency on the plugin or an external builder to use this package. No builder link was generated. Image concepts were made with the built-in image-generation tool. Official GSAP ScrollTrigger guidance was consulted for the animation plan; it has not been installed as a local skill.

## Resume without repeating onboarding

The audience, stack emphasis, projects, career history and design concerns are already known. Continue from them. Request only specific missing content when necessary; do useful implementation/design work meanwhile.

