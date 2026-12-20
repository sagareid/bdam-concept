# "Cleared" bDAM Concept Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the single-page, scroll-driven portfolio site "Cleared: a rights-aware brand DAM concept" locally with Claude Code (not Lovable) and host it on GitHub Pages.

**Architecture:** A static Vite + React SPA with no backend. All copy and synthetic data live in typed files under `src/content/`. Each page section is one component under `src/sections/`. The demo's rights logic is a pure module (`src/demo/engine.ts`) that is tested on its own. A GitHub Actions workflow builds the site and deploys it to Pages on every push to `main`.

**Tech Stack:** Node 22, Vite, React 18 + TypeScript, Tailwind CSS v4, shadcn/ui, Framer Motion, the chosen theme's fonts self-hosted through `@fontsource/*` (no Google Fonts call), Vitest and Testing Library. Hallmark (Claude Code plugin `hallmark@hallmark`, v2.0.0) supplies the design theme and audits the finished page.

**Spec:** `docs/spec/bdam-lovable-prompt.md`, the Lovable prompt the user pasted on 2026-12-20, saved verbatim in Task 1. All copy, numbers, rules and section order come from that file. Its "Look and feel" palette and type are replaced by the Hallmark theme the user picks (decided 2026-12-20). The theme is recorded in `docs/spec/theme.md` (Task 1b). Prompts 2–4 in the spec become Tasks 10–11.

## Global Constraints

- Disclaimer, verbatim, in the footer and the About dialog: "Independent concept by Sagar Eidnani, built for a job application. Not affiliated with or endorsed by any company. All personas and data are synthetic."
- Footer, verbatim: "Built with AI-assisted tools. The analysis, prioritisation and product decisions are my own."
- No company logos, brand fonts, product names or photography. No stock photos of people. Only generic garment names.
- Only the spec's statistics, each with its source shown. No invented numbers, testimonials or results.
- Colours and fonts come only from `docs/spec/theme.md`, through the CSS variables in `src/styles/tokens.css`. No colour or font is hardcoded in components. The spec's token *roles* stay: ink, paper, stone, mist, graphite, accent, plus three status colours (cleared, blocked, review) that are always green-, red- and amber-family, in light and dark.
- Type: the theme's heading and body fonts. Body max 68ch. Sentence case. No emoji. The theme decides on gradients, shadows and caps, within Hallmark's Floor rules.
- Hallmark's photo library is not used, because the spec bans stock photos of people. Its optional comp step (needs `TOGETHER_API_KEY`) is skipped.
- Layout: 8px grid, content max-width 1200px, 120px between sections on desktop and 72px on mobile. Must be responsive at 375, 768 and 1440px.
- All motion turns off under `prefers-reduced-motion`. No motion loops.
- No image over 200KB. Target Lighthouse 90+ for performance and accessibility.
- Placeholders `LINKEDIN_URL` and `EMAIL` live only in `src/content/contact.ts`. The user fills them in.
- Vite `base` is `/bdam-concept/`, the GitHub repo name. Change it in one place (`vite.config.ts`) if the repo is named differently.
- Hallmark's scripts live in the plugin folder under `~/.claude/plugins/`, which the sandbox hides from commands. They run either after the user adds that folder to `sandbox.filesystem.allowRead`, or by the user with `!`. That choice is theirs.
- Sandbox: Claude cannot `git push`, write outside this folder, or install system packages. The npm cache is kept in the project (`.npmrc` with `cache=.npm-cache`, which is gitignored). The first `npm install` needs `registry.npmjs.org` approved at the network prompt.

## Review Focus

1. **Accuracy of the real-world claims.** The case cards name real companies and people, and the stats name real vendors. Every claim must link to a source that exists and match its wording, with each case labelled "Allegations as reported". Test: `content.test.ts › every stat and case resolves to a source with a url` (Task 2). There is also a manual check of each link in Task 11.
2. **Reduced motion.** A reader with reduced motion on must still see final numbers, a filled timeline and fully drawn diagrams, not empty states. Test: `CountUp.test.tsx › shows final value immediately under reduced motion` (Task 3) and `Timeline.test.tsx › reduced motion renders all steps active` (Task 4).
3. **GitHub Pages subpath.** Assets and the one-page summary must load under `/bdam-concept/`, including on a page reload. Summary therefore uses `?view=summary`, not a route path. Test: `build.test.ts › built index references /bdam-concept/ assets` (Task 1) and `App.test.tsx › ?view=summary renders summary` (Task 9).
4. **375px phones.** The SVG graph, ontology diagram and 2×2 must not cause sideways scroll. Test: Task 10 step "no element wider than viewport" at 375px in the browser.
5. **Status colours under any theme.** A theme's palette can make cleared, blocked and review hard to tell apart, or hard to read, especially in dark mode. Each badge must reach 4.5:1 contrast with its text, and each status also shows a text label, never colour alone. Test: `tokens.test.ts › status colours meet 4.5:1 in light and dark` (Task 1b). The keyboard tests in Tasks 5, 6 and 8 cover keyboard use.

---

### Task 0: Prerequisites (the user does these; Claude cannot)

- [ ] Install Node 22 system-wide, e.g. via NodeSource: `! curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt install -y nodejs`. Do not use nvm: it installs into `~/.nvm`, which the sandbox hides from commands.
- [ ] Create an empty public GitHub repo named `bdam-concept`.
- [ ] Install Hallmark: `/plugin marketplace add nutlope/hallmark`, then `/plugin install hallmark@hallmark`.
- [ ] Decide how Hallmark's scripts may run (see Global Constraints): add the plugin folder to `sandbox.filesystem.allowRead`, or run them yourself with `!`.
- [ ] Optional, for Hallmark's render checks: `! npm i -g puppeteer-core` and Chrome.
- [ ] Verify: `node --version` prints v22.x, and `/hallmark:hallmark` is listed in `/skills`.

### Task 1: Scaffold, tokens and deploy pipeline

**Files:**
- Create: `docs/spec/bdam-lovable-prompt.md` (the pasted prompt, verbatim)
- Create: the Vite React-TS app at the project root, `.npmrc`, `.gitignore` (`node_modules`, `dist`, `.npm-cache`)
- Create: `src/styles/tokens.css` (the spec's palette as CSS variables, light and `.dark`), `src/styles/globals.css` (fonts, type scale, focus ring in accent)
- Create: `vite.config.ts` (`base: '/bdam-concept/'`), `vitest.config.ts`
- Create: `.github/workflows/deploy.yml` (Node 22, `npm ci`, `npm test`, `npm run build`, `actions/upload-pages-artifact` from `dist`, then `actions/deploy-pages`)
- Test: `src/__tests__/build.test.ts`

- [ ] `git init -b main`, save the spec, scaffold, then `npx shadcn init` (neutral base colour, CSS variables on).
- [ ] Write the failing test `built index references /bdam-concept/ assets`. It runs `vite build` programmatically and asserts that `dist/index.html` contains `/bdam-concept/assets/`.
- [ ] Run `npx vitest run src/__tests__/build.test.ts`. Expected: FAIL until the base is set.
- [ ] Set the base and tokens. Re-run. Expected: PASS.
- [ ] Commit: `chore: scaffold vite app, tokens, pages workflow`.

### Task 1b: Pick the Hallmark theme and turn it into tokens

**Files:**
- Create: `docs/spec/theme.md` (the chosen theme: name, every colour as hex with its role, fonts and weights, type scale, radius, border and shadow rules, and its motion notes)
- Modify: `src/styles/tokens.css`, `src/styles/globals.css`
- Test: `src/styles/tokens.test.ts`

- [ ] Run `/hallmark:hallmark` with a brief drawn from the spec: the audience (hiring manager, 3-minute skim), the story arc, the tone (confident, calm, editorial), "no photography", and that the result becomes React design tokens. Ask it for its three themes only, not a built page.
- [ ] Show the user the three themes. The user picks one. Write it to `docs/spec/theme.md`.
- [ ] Map the theme onto the spec's token roles in `tokens.css`, light and `.dark`. Derive the three status colours inside the theme's palette if it lacks them, keeping them green-, red- and amber-family.
- [ ] Write the failing test `status colours meet 4.5:1 in light and dark`. It parses `tokens.css` and computes WCAG contrast of each status colour against its badge text and the paper colour. Also add `body text meets 4.5:1 on paper and stone`.
- [ ] Run `npx vitest run src/styles/tokens.test.ts`. Expected: PASS after any adjustment. If a theme colour has to change to pass, note it in `theme.md`.
- [ ] Install the theme's fonts with `@fontsource/*` and wire them into `globals.css`.
- [ ] Commit: `feat: hallmark theme tokens`.

### Task 2: Content and sources as typed data

**Files:**
- Create: `src/content/types.ts`, `sources.ts` (the 11 sources, each `{id, label, url}`), `stats.ts`, `cases.ts`, `problems.ts`, `tools.ts`, `timeline.ts`, `ontology.ts`, `capabilities.ts`, `benefits.ts`, `career.ts`, `plan90.ts`, `contact.ts`, `headlines.ts`
- Test: `src/content/content.test.ts`

**Interfaces:**
- Produces: `Source {id: number; label: string; url: string}`, `Stat {value: number; suffix: string; label: string; sourceId: number}`, `Case {brand: string; summary: string; sourceId: number}`, `TimelineStep {time: string; minutes: number; lost: boolean; text: string}`, `OntologyNode {id: string; label: string; definition: string}`, `OntologyEdge {from: string; to: string; label: string}`, `headlines: Record<SectionId, string>`, where `SectionId = 'hero'|'day'|'problems'|'evidence'|'gap'|'solution'|'try'|'benefits'|'why'|'cta'`.

- [ ] Write the failing tests:
  - `every stat and case resolves to a source with a url`: every `sourceId` is in `sources`, and each `url` starts with `https://`.
  - `timeline totals match spec`: the sum of minutes is 150 and the sum of lost minutes is 80.
  - `every headline is a full sentence`: each one starts with an uppercase letter and ends in `.` or `?`.
  - `names no company`: no company name in any content export or in the built page.
  - `placeholders only in contact.ts`.
- [ ] Run them. Expected: FAIL (modules missing).
- [ ] Fill in the data from the spec verbatim. Research each source URL with WebSearch and record the exact article URL. If a source can't be found, flag it to the user instead of guessing.
- [ ] Run the tests. Expected: PASS. Commit: `feat: content and sources data`.

### Task 3: Page shell and motion primitives

**Files:**
- Create: `src/components/Nav.tsx`, `ScrollProgress.tsx`, `Section.tsx` (band: `'paper'|'stone'|'ink'`, id, headline; fades up 24px once), `CountUp.tsx`, `DrawPath.tsx` (stroke-dashoffset draw-in), `ThemeToggle.tsx`, `Footer.tsx`, `AboutDialog.tsx`, `src/hooks/useActiveSection.ts`, `src/hooks/useMotionOK.ts` (wraps Framer's `useReducedMotion`)
- Test: `src/components/__tests__/CountUp.test.tsx`, `Nav.test.tsx`

**Interfaces:**
- Produces: `<Section id band headline>`, `<CountUp value suffix />`, `<DrawPath d delay />`, `useMotionOK(): boolean`.

- [ ] Write the failing tests: `shows final value immediately under reduced motion` (mock matchMedia) and `nav marks current section with aria-current`.
- [ ] Implement. Dark mode follows the system by default, with a toggle in the nav saved to localStorage. Footer: the two verbatim lines and a numbered source list from `sources.ts`.
- [ ] Run the tests. Expected: PASS. Commit: `feat: page shell and motion primitives`.

### Task 4: Hero and Day in the life

**Files:** `src/sections/Hero.tsx` (with `HeroGraph.tsx`), `DayInLife.tsx` (with `Timeline.tsx`); Test: `Timeline.test.tsx`

- [ ] Write the failing tests: `reduced motion renders all steps active`, and `summary shows 150 / 80 / ~10 min from timeline data`. Derive the numbers from the data, never hardcode them.
- [ ] Implement. The timeline progress comes from Framer `useScroll` on the section. The clock and stacked bar read the active step's cumulative minutes.
- [ ] Run the tests. Expected: PASS. Commit.

### Task 5: Problems, Evidence and The gap

**Files:** `src/sections/Problems.tsx`, `Evidence.tsx` (stats, cases, AI Act band), `Gap.tsx`; Test: `Problems.test.tsx`, `Gap.test.tsx`

- [ ] Write the failing tests: `problem card expands with Enter and sets aria-expanded`, and `selecting a tool card shows Strong at / Where it falls short`.
- [ ] Implement. Use shadcn Collapsible for the problem cards. The tool cards are a `radiogroup`. Cases show the "Allegations as reported" label and the stat note verbatim.
- [ ] Run the tests. Expected: PASS. Commit.

### Task 6: Solution (ontology, capabilities, guardrails, architecture)

**Files:** `src/sections/Solution.tsx`, `OntologyDiagram.tsx`, `ArchitectureStack.tsx`; Test: `OntologyDiagram.test.tsx`

- [ ] Write the failing test: `focusing a node highlights its edges and shows its definition`. Nodes are focusable buttons inside the SVG.
- [ ] Implement. Fixed SVG `viewBox` with Asset at the centre. Draw edges from `ontology.ts`. The architecture bars animate bottom to top, and the orchestration bar has a dashed border and the "Design assumption" label.
- [ ] Run the test. Expected: PASS. Commit.

### Task 7: Demo engine (pure logic, TDD)

**Files:** `src/demo/assets.ts` (about 20 synthetic assets), `src/demo/engine.ts`; Test: `src/demo/engine.test.ts`

**Interfaces:**
- Produces: `type Status = 'cleared'|'blocked'|'review'`, `evaluateRights(asset: DemoAsset, ctx: {market: string; channel: string; date: string}): {status: Status; reason?: string}`, `searchAssets(chipId: ChipId, opts: {plain: boolean}): Array<DemoAsset & {status: Status; reason?: string}>`.

- [ ] Write the failing tests:
  - An expired contract gives blocked with "Contract expired 14 Dec".
  - A market outside the contract gives blocked with "Not cleared for EMEA".
  - An AI edit the talent contract doesn't permit gives blocked with "AI edit not permitted by talent contract".
  - An AI edit with no disclosure gives review with "AI-edited, disclosure missing".
  - With `plain: false`, blocked assets are excluded. With `plain: true`, they are included.
  - Each chip returns 6–8 assets with at least one of each status across all chips.
- [ ] Run them. Expected: FAIL. Implement. Rules are checked in order: expiry, market, channel, AI permission, then disclosure. The first failure wins. Run again. Expected: PASS. Commit.

### Task 8: Demo UI and the 2×2

**Files:** `src/sections/TryIt.tsx`, `DemoWindow.tsx`, `AssetTile.tsx` (abstract SVG garment silhouettes, no raster images), `AssetPanel.tsx` (shadcn Sheet: rights, provenance, brand score against guideline v3, performance bars, "Why this result?" path drawn with `DrawPath`), `FitPerformance2x2.tsx`; Test: `Demo.test.tsx`

- [ ] Write the failing tests: `chip shows tiles with status badges`, `compare toggle brings blocked assets back`, and `tile opens panel with Enter and Escape restores focus`.
- [ ] Implement using `searchAssets` from Task 7. Run the tests. Expected: PASS. Commit.

### Task 9: Benefits, Why me, Closing and summary view

**Files:** `src/sections/Benefits.tsx`, `WhyMe.tsx` (career timeline, needs→evidence matcher, gap card, 30/60/90), `ClosingCTA.tsx`, `src/Summary.tsx` (print stylesheet), `src/App.tsx`; Test: `App.test.tsx`

- [ ] Write the failing tests: `?view=summary renders summary`, and `sections render in spec order` (check the ids in DOM order).
- [ ] Implement. Run the tests. Expected: PASS. Commit.

### Task 10: Polish and mobile passes (spec prompts 2 and 3)

- [ ] Apply spec prompt 2: 8px grid, aligned edges, and hover, active and focus states on everything. Remove motion that doesn't aid understanding.
- [ ] Apply spec prompt 3:
  - The timeline clock becomes a slim sticky bar.
  - The tool cards become swipeable (CSS scroll-snap).
  - The ontology gets a tap-to-explore list below the diagram.
  - The panel becomes a bottom-sheet Sheet under 768px.
  - The 2×2 stays readable at 375px.
- [ ] Verify with `npm run dev` in Chrome DevTools at 375, 768 and 1440px. In the console, `[...document.querySelectorAll('*')].filter(e=>e.scrollWidth>innerWidth).length` must be 0. The user runs the dev server outside the sandbox (`! npm run dev`), because sandboxed servers aren't reachable from the browser.
- [ ] Run `/hallmark:hallmark audit` against the running page, plus the lint script: `node <hallmark plugin folder>/skills/hallmark/scripts/sloplint.mjs dist --render` (`--render` needs puppeteer-core and Chrome; static checks run without them). Fix every Floor failure. Fix Reflex and Finish findings unless they contradict the spec, and note any that are skipped.
- [ ] `npm test` still passes. Commit.

### Task 11: Final audit and deploy (spec prompt 4)

- [ ] Run `npm test && npm run build`. Expected: all pass, and nothing in `dist/assets` is over 200KB.
- [ ] Open every source link by hand and confirm it supports its claim.
- [ ] Check that the only placeholders left are `LINKEDIN_URL` and `EMAIL`, or the real values if the user gives them.
- [ ] The user runs Lighthouse (DevTools) on the production preview (`! npx vite preview`). Expected: 90+ for performance and accessibility, and no console errors.
- [ ] Commit: `chore: final audit`.
- [ ] The user pushes, because Claude can't: `! git remote add origin git@github.com:<user>/bdam-concept.git && git push -u origin main`. Then in GitHub, Settings → Pages → Source: GitHub Actions.
- [ ] Verify: the Actions run is green and `https://<user>.github.io/bdam-concept/` loads, including `?view=summary`.
