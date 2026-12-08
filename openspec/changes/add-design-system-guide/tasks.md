## 1. Gather exact values

- [x] 1.1 Re-run the usage grep over `src/**/*.tsx` (colors, font weights/sizes, tracking, radius, borders, shadows, spacing, motion durations/eases) and pick one real file example per pattern; verify every value planned for the guide appears in the code
- [x] 1.2 Review the header, sidebar, buttons, cards, modals, forms and section headers on `/`, `/about`, `/career`, `/skybook`, `/software`, `/support`; verify each component pattern in the guide matches what renders

## 2. Write the guide

- [x] 2.1 Create `DESIGN_SYSTEM.md` with: principles; surface modes (dark home vs light inner); color (mono palette, ink `#080b10`, gray roles, `#030514`, scoped product accents, blue reserved); verify each color lists its classes and usage role
- [x] 2.2 Add typography (Outfit only, Tektur reserved, weight roles, recommended size scale, uppercase + tracking rules, legacy px sizes), and spacing/layout (gap/padding steps, section padding, max widths, `md:`-first breakpoints); verify sizes are given as Tailwind classes
- [x] 2.3 Add shape (sharp vs pill vs xl by role, border weights, shadow levels, glass blur on dark), and components (primary/secondary/on-dark buttons, framed media, cards, forms, modals, section heading) with copy-paste class strings; verify each class string exists in the codebase
- [x] 2.4 Add motion (framer `whileInView` fade defaults, durations 0.5/0.8/1, `easeOut`, GSAP limited to home scenes, reduced-motion note), responsive rules, a do/don't checklist, and a "How to update this guide" note; verify the file renders cleanly as Markdown (ASCII diagrams only)

## 3. Wire it in

- [x] 3.1 Add one line to `AGENTS.md` telling future work to follow `DESIGN_SYSTEM.md` for any UI change; verify `CLAUDE.md` still loads `AGENTS.md`
- [x] 3.2 Confirm no file under `src/` changed (diff limited to `DESIGN_SYSTEM.md` and `AGENTS.md`)
