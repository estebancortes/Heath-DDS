# Frontend Agent Handoff

## Latest user-directed changes

- Keep the light-page background consistent with the hero left-side field.
- The hero title split must align to the exact background seam in the middle of the hero.
- Remove suggestive or strategy-sounding frontend copy from the hero.
- Do not repeat proof stats in both the hero and the authority section.
- Remove the Pathways intro line: "Choose the chapter that matches why you are here."

## Implemented in this pass

- The global light background now matches the hero left-side field.
- Light and sand sections now sit on the shared page field instead of introducing a second light tone.
- The hero title now uses two literal text layers:
  - dark base layer on the left
  - ivory clipped layer on the right
  - split is driven from the viewport midpoint via `--hero-title-split`
- Removed the hero side-note block.
- Removed the hero proof rail.
- Kept proof stats only in the AuthorityStats section.
- Removed the Pathways intro block and left the router cards only.
- Reduced the authority rail from four proof items to three.

## Files changed in this pass

- `src/app/globals.css`
- `src/components/ui/section-shell.tsx`
- `src/components/home/home-hero.tsx`
- `src/components/home/authority-stats.tsx`
- `src/components/home/pathways.tsx`
- `src/content/home.ts`

## Validation

- `npm run lint` passes
- `npm run build` passes
- local dev server restarted cleanly on `http://localhost:3000`

## Current follow-up focus

- visually confirm the hero title split against the exact 50/50 seam while scrolling
- continue removing any remaining strategy-sounding or overly explanatory copy
- tighten section hierarchy after the hero simplification
