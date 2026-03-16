# AGENTS.md

## Project identity
This repository is for a premium, cinematic authority website for:

HEATH HENDRICKSON, DDS

This is not a generic dental clinic website.
This is not a generic course funnel.
This is not a luxury cosmetic dentistry website.

This website is a surgeon authority platform, dentist training platform, personal brand hub, and social mission platform.

## Primary audience
Dentists seeking wisdom teeth surgery and IV sedation training.

## Secondary audience
Patients seeking affordable, specialized wisdom teeth care.

## Supporting audience
Visitors learning about Heath's story, philosophy, and free dental initiative.

## Core brand idea
Freedom through mastery.

## Source of truth
Before making design, content, UX, or code decisions, read these files in `/content`:

- master-brand-source.md
- 07-interview-notes.md
- 08-current-sites-extracted.md
- 09-video-asset-plan.md
- 10-rewrite-priorities.md
- 11-creative-ui-ux-agent-brief.md
- 12-reviews-and-testimonials-source.md
- 13-homepage-scene-lock.md

## Content rules
- Prefer real authority over decorative UI.
- Prefer video and real footage over diagrams.
- Prefer grounded, premium, human language over generic elegance.
- Preserve the real positioning:
  - Heath is a highly experienced wisdom teeth surgeon
  - Heath teaches dentists real procedures in real clinical settings
  - Heath helps dentists who feel stuck, burned out, or dissatisfied
  - Heath provides accessible patient care
  - Heath leads a real free dental initiative

## Visual rules
- Use GSAP and Lenis as mandatory parts of the motion system.
- Motion should feel premium and cinematic.
- Avoid unnecessary diagrams and abstract filler.
- Favor portrait-led layouts, background videos, trust signals, and strong typography.
- Keep typography larger, more contrasted, and more intentional than a normal dental site.
- Use exactly two fonts. If a script or italic expression is used, it must come from the existing display-family direction rather than introducing a third unrelated font.

## Tone rules
- premium
- calm
- grounded
- credible
- human
- never cheesy
- never generic
- never startup/SaaS sounding

## Important personal brand layer
Heath's habits are part of the brand story:
- cold plunging
- gym / lifting weights
- staying physically healthy
- skiing
- reading
- maintaining a social life
- staying active outside the clinic

These should be framed as grounded resilience and perspective, not influencer lifestyle content.

## Build approach
When asked to implement changes:
1. inspect the relevant existing components first
2. read the content files first
3. preserve clean architecture
4. favor clarity and authority over decoration
5. if current copy conflicts with the content files, rewrite it
6. do not leave internal notes, placeholder instructions, or suggestion copy in user-facing page content

## Homepage lock
- The homepage sequence is locked in this order:
  - SiteHeader
  - HomeHero
  - AuthorityStats
  - Pathways
  - MeetHeath
  - Programs
  - Testimonials
  - WisdomTeethCareTrust
  - FreeDentalProgram
  - FAQ
  - CTA
  - SiteFooter
- EditorialManifesto stays cut from the homepage.
- Hero direction is locked to a split-field composition with oversized typography, restrained UI, environmental video, and less copy.
- The homepage loader directive is locked to an `HH` monogram with a short premium loading bar that runs once per session.
- Testimonials must use real approved proof only. Do not invent quotes, names, outcomes, or composite testimonials.
- Free Dental must not borrow unrelated footage or pretend missing footage exists.
- Keep stat integrity exact:
  - `200,000+ wisdom teeth removed` is not the same claim as `300,000+ teeth removed`.
  - Do not merge or blur those numbers unless Heath's team approves a unified published stat.
- GSAP and Lenis should pace typography, transitions, and scene changes, not create gimmicks.
