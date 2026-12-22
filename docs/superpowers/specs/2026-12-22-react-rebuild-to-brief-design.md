# Design: rebuild the React site to the brief

Date: 2026-12-22. Status: draft for approval.

## Intent

Rebuild the Vite + React site (root `index.html` → `src/`) so it follows `brief.md` (content and section order) and `direction.md` (look). The user may grow this into a full-scale project, so the code must stay reusable: content separate from components, components separate from page assembly, all tested.

## Goals
- The page carries every section of the brief, in the brief's order (0 to 11), with its exact wording.
- The look follows `direction.md`: ink/paper/stone bands, red accent `#C8102E` under 5% of any screen, Inter Tight headings + Inter body, 12px radius, 1px Mist borders, no shadows, gradients or glows, motion that plays once and is off under reduced motion.
- Reusable structure: copy lives in typed `src/content/*.ts`; sections in `src/sections/` read only from content; shared parts (Band, CountUp, StatusBadge, GarmentArt, SidePanel/BottomSheet) in `src/components/`.
- Interactions from the brief all work: scroll-linked timeline with sticky clock and stacked bar; expandable problem cards; clickable tool cards; build-vs-buy; 7-slab exploded layer view with keyboard (arrows, Enter, Esc), side panel / bottom sheet under 700px; "Trace a workflow" with an SVG path and synced step list; demo; 90-day line that fills on scroll; one-page summary view.

## Non-goals
- No backend, analytics, forms or sign-up.
- No new platform choices: stays Vite, React 19, Tailwind 4, shadcn/radix, framer-motion, vitest.

## Anti-goals (a failure even if it works)
- Any company logo, wordmark, brand font, product name, photo, or the hiring company's name (the existing build-time name guard stays).
- Invented numbers, testimonials or results; any statistic without its source.
- Every section looking like heading-plus-card-grid.

## Constraints
- Content and claims: only what `brief.md` gives.
- Nothing is pushed or published without the user's say-so.
- Sandbox: no headless-browser screenshots unless Chrome works; render check via `npm run check:render` when possible.

## Approaches
1. **Restructure in place (chosen by the user).** Keep the stack, the demo engine and the 91 tests; re-theme `tokens.css`; move brief copy into `src/content/`; rework existing sections and add the missing ones. Reuses the most and keeps the parts reusable.
2. Fresh `src/` ported from `cleared/index.html`. Cleaner brief match but discards tested, working code.
3. Wrap the single-file page in React. Fastest, but nothing reusable, which defeats the reason for React.

## What changes, section by section

| Brief § | Component | Change |
|---|---|---|
| 0 Nav | `Nav` | Brief labels: The problem · Evidence · The gap · The layer · Q1 plan · Try it · Why me; "Get in touch" button → `#talk` |
| 1 Hero | `Hero`, `HeroGraph` | New subhead, two pill buttons, tags; graph rebuilt: Contract (DocuSign) → Asset → Market, A green "Cleared to 31 Mar", B red "Contract expired" → Scene7 "Unpublished · CDN purged"; plays once |
| 2 Day in the life | `DayInLife`, `Timeline` | Six steps, sticky clock, black/red stacked bar, summary, "Three weeks later" red-bordered card, caption |
| 3 Five problems | `Problems` | Five expandable cards with "Who it hits" / "What it costs" |
| 4 Evidence | `Evidence`, new `CaseCards`, new `LawBand` | Five count-up stats with sources, caveat note, four case cards "Allegations as reported", ink band "2 August 2026." |
| 5 The gap | `Gap`, new `BuildVsBuy` | Six tool cards (strong at / falls short), gap callout, build-vs-buy card |
| 6 The layer | `Solution` → new `LayerStack`, `TraceWorkflow`, `LayerPanel`; `OntologyDiagram` kept as "Inside layer 5" | 7 slabs, CSS 3D explode (button + first scroll), hover lift, panel; observability rail; 4 traces; caption. Reduced motion: flat list |
| 6b Q1 plan | new `Q1Plan` | Five Q1 cards, contract rules strip, R1–R3 roadmap, "deliberately not do", "risks I'd manage" |
| 7 Try it | `TryIt`, `AssetMatrix`, `AssetTile`, `AssetDetails`, `engine.ts` | Four chips; search chips show the brand-fit × performance matrix plus tiles; "Contract expires tomorrow" view (3 assets, policy, countdown, unpublish → purge → notify, Restore, approval card Approve / Keep live / Escalate); "SharePoint" view (5 files, Move to bDAM with pre-filled metadata, leakage counter); plain-search toggle; detail panel with "Why this result?" path; ~20 synthetic assets |
| 8 Benefits | `Benefits` | Seven cards Today / How a pilot proves it; three guardrail metrics |
| 9 Why me | `WhyMe`, new `NinetyDays` | Lede, four pillars in brief order, count-up stats + caption, blend callout, Day 30/60/90 on a line that fills on scroll |
| 10 CTA | `ClosingCTA` | "Connect on LinkedIn", "View one-page summary" (`?view=summary`) |
| 11 Footer | `Footer`, `AboutDialog` | Both disclaimers verbatim; 14 numbered sources |

Theme: `tokens.css` rewritten to direction values (light and dark); `@fontsource/inter-tight` and `@fontsource-variable/inter` replace Hedvig and Geist; `docs/spec/theme.md` rewritten to point at `direction.md`.

Reference implementation for wording, demo data and interaction details: `cleared/index.html`.

## Decided by the user
- Rebuild the React site, not ship the single file (reason: reuse for a full-scale project).
- Restructure in place.
- 2026-12-22: the ontology diagram keeps **looping** (auto-cycling its branches), placed under the layer stack as "Inside layer 5". This is a deliberate exception to the direction's "never looping"; it stops under prefers-reduced-motion. Every other animation plays once.
- 2026-12-22: **the theme is a first-class deliverable**, not a reskin at the end. Acceptance for the theme:
  - `tokens.css` holds exactly the direction's values (Ink #111111, Paper #FFFFFF, Stone #F4F2EF, Mist #E6E3DF, Graphite #5B5B5B, Accent #C8102E, Cleared #1F7A4D, Caution #B7791F; dark ground #0E0E0E, text #F5F5F5, panels #1A1A1A), tested by `tokens.test.ts`, with WCAG AA contrast checks for text/ground pairs in both modes.
  - Inter Tight 600–700 headings (hero 56–72px desktop, ~40px phone, line-height ~1.05); Inter 17px/1.6 body, max ~68ch. Self-hosted via `@fontsource`.
  - 12px radius, 1px Mist borders; a test that compiled CSS contains no `box-shadow` beyond focus, no gradients, no `text-transform: uppercase`, no letter-spacing on labels.
  - Bands alternate paper / stone / ink full-bleed in the brief's order; accent used only for key numbers, blocked state, active states and focus ring, never one coloured word in a headline.
  - Theme done first (task 1 of the plan), so every section is built on it, and checked again at the end.
- Earlier sessions: no "Email me" button (overrides the brief's EMAIL); LinkedIn URL in `contact.ts`; brand-fit × performance matrix in Try it.

## My calls (correct any)
- Try it keeps the matrix and adds the brief's chips and tiles (chips filter what the matrix and tiles show), as `cleared/index.html` already does.
- Tests are written alongside each section (content tests for wording/sources, behaviour tests for every control); old tests for removed copy are updated, not deleted silently.
- `cleared/` is left untouched until the React site is at parity; deleting it is a separate yes/no for the user.

## Left to the builder
- Exact layouts per section, within the direction and "vary the composition".
- Component split inside each section.
- SVG drawing of garments and diagrams.
