# Homepage Scene Lock

## Status
Homepage direction is locked.
This file is the source of truth for section order, scene purpose, media placement, typography emphasis, motion behavior, and proof discipline before frontend implementation continues.

## Locked order
1. SiteHeader
2. HomeHero
3. AuthorityStats
4. Pathways
5. MeetHeath
6. Programs
7. Testimonials
8. WisdomTeethCareTrust
9. FreeDentalProgram
10. FAQ
11. CTA
12. SiteFooter

## Hard decisions already made
- EditorialManifesto stays cut.
- Dentists are clearly primary on the homepage.
- Patients stay visible as a trust layer, not as the lead audience.
- Heath's story stays grounded in present-tense work and real life, not abstraction.
- Testimonials must use real approved proof only.
- Free Dental must never fake mission footage.
- The hero stays short and visually dominant.
- GSAP and Lenis are for pacing and lettering, not for novelty.

## Global creative rules
- Hero direction is inspired by the Aventura reference:
  - split-field composition
  - oversized typography
  - restrained UI
  - environmental video
  - less copy
- Loader directive:
  - HH monogram
  - loading bar
  - short
  - premium
  - once per session
- Exactly two fonts only.
- Larger type and less copy across the homepage.
- Background-video environments should replace boxed media when the footage is strong enough.
- Internal suggestion or staging language must not appear in the live site.
- Keep stat integrity exact:
  - `200,000+ wisdom teeth removed` stays distinct from `300,000+ teeth removed`
  - do not collapse or blur those claims

## Scene directives

### 1. SiteHeader
- Job: establish a restrained, dentist-first navigation frame.
- Audience: dentists first.
- Copy: short nav labels only.
- CTA: `Apply for Training`.
- Motion: subtle state change on scroll only.
- Avoid: oversized navigation, equal-weight menu clutter, excessive header chrome.

### 2. HomeHero
- Job: establish Heath as a practicing surgeon-mentor and make the primary audience obvious.
- Audience: dentists first.
- Media: `Heath-Lecture.mov` as the environmental hero video.
- Typography: oversized display line, short supporting copy, two CTAs max.
- Motion: loader resolves into hero typography and restrained background movement.
- Copy emphasis: mastery, real clinical flow, active patient care, dentist freedom through capability.
- Avoid: long explanatory paragraphs, multiple competing CTAs, boxed hero media.

### 3. AuthorityStats
- Job: let proof register before explanation.
- Audience: dentists first, patients second.
- Media: typographic proof section; no decorative media needed.
- Typography: very large numbers, concise explanations.
- Motion: restrained reveal and number pacing only.
- Proof rule: use approved stats only.
- Avoid: blurry or merged numbers, motivational filler around the stats.

### 4. Pathways
- Job: route visitors fast without turning the section into a major editorial chapter.
- Audience: all visitors.
- Media: none required unless real stills materially help.
- Typography: compact, directional, highly scannable.
- Motion: minimal.
- Copy emphasis: training first, patient care second, Meet Heath third.
- Avoid: over-designed cards, long copy, equal-weight brand-worldbuilding.

### 5. MeetHeath
- Job: make Heath feel current, personal, and grounded.
- Audience: dentists first, broader brand audience second.
- Media: `Heath-Close up.mov` as the core visual.
- Typography: large headline, short paragraphs, strong quote treatment.
- Motion: slow portrait or video reveal, premium typography pacing.
- Copy emphasis: he still treats, he still teaches, and the life around the work keeps the platform human.
- Avoid: sentimental biography, influencer framing, abstract philosophy without lived context.

### 6. Programs
- Job: show the dentist offer with more specificity and weight.
- Audience: dentists only.
- Media:
  - `Heath-Hands-on.mov` for the surgery chapter
  - `Heath-WesternSurgicalSedation.mov` for the sedation chapter
- Typography: clear chapter hierarchy and strong section numbers.
- Motion: stepped progression, chapter pacing, no card-grid feel.
- Copy emphasis: live-patient surgical mentorship, IV sedation systems, longer-range practice integration.
- Avoid: patient-care content in this section, generic course-funnel language, small-card layout.

### 7. Testimonials
- Job: deliver real proof for the primary audience.
- Audience: dentists first.
- Media: use approved portraits or subtle proof footage only if available.
- Typography: quote-led, attributed clearly, high legibility.
- Motion: restrained reveal tied to proof blocks.
- Copy emphasis: peer respect, practical implementation, safety, clarity, confidence.
- Proof rule: dentist proof first, patient proof after.
- Avoid: theme cards with no proof, invented paraphrases, unattributed claims.

### 8. WisdomTeethCareTrust
- Job: separate patient-care trust from dentist training and prove the work is still current.
- Audience: patients first, dentists second.
- Media: `Heath-Surgery.mov` as the environmental or primary patient-care visual.
- Typography: clear trust headline, short supporting explanation, concise trust pillars.
- Motion: smooth reveal and calm pacing.
- Copy emphasis: specialized wisdom teeth care, sedation experience, efficient systems, direct patient path.
- Avoid: folding patient care back into training, overly generic local-clinic language.

### 9. FreeDentalProgram
- Job: show mission credibility without turning the section into sentiment or theater.
- Audience: supporting audience, with relevance to both dentists and patients.
- Media: use only real mission footage or documentary photography from the actual free dental work.
- Typography: typographic weight should carry the section even if media is absent.
- Motion: restrained.
- Copy emphasis: service, access, structure, community impact, real professional purpose.
- Avoid: fake mission visuals, charity theater, placeholder notes in the public page.

### 10. FAQ
- Job: answer objections without bloating the upper homepage.
- Audience: all visitors, with dentists first.
- Media: none.
- Typography: large questions, plain answers.
- Motion: simple accordion behavior.
- Copy emphasis: dentist training first, patient care second, mission third.
- Avoid: equal-weight tabs that dilute hierarchy, filler language.

### 11. CTA
- Job: close on the dentist path while preserving secondary routes.
- Audience: dentists first.
- Media: none required.
- Typography: strong closing line, short support.
- Motion: restrained.
- CTA structure:
  - primary: training inquiry
  - secondary: patient care route
- Avoid: vague contact language, equal-weight closes for every audience.

### 12. SiteFooter
- Job: close the page cleanly under Heath's name.
- Audience: all visitors.
- Copy: brief brand summary and navigation.
- Motion: none beyond subtle hover treatment.
- Avoid: extra slogans, decorative clutter, second sales pitch.

## Background video conversions
- Hero: background-video environment
- Meet Heath: portrait-led video environment
- Programs: surgery and sedation chapters should prefer background-driven or large-environment footage over boxed media
- WisdomTeethCareTrust: prefer an environmental surgery layer over a framed card
- FreeDentalProgram: only convert to a media environment when real mission footage exists

## Proof and approvals
- Use approved dentist quotes from `content/12-reviews-and-testimonials-source.md`
- Preserve direct quotes carefully when used verbatim
- Do not invent Free Dental testimonials where none exist
- Confirm any stat before treating it as final homepage proof

## What stays out
- Editorial manifesto content
- decorative diagram sections
- suggestion-language copy
- placeholder staging labels
- fake mission visuals
- merged or fuzzy stats
