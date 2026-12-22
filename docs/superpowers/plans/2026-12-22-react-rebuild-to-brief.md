# React rebuild to the brief: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the Vite + React bDAM concept site so its sections, copy and interactions follow `brief.md` and its look follows `direction.md`, with reusable content, components and tests.

**Architecture:** Restructure in place. Copy lives in typed modules under `src/content/` (one per section); sections in `src/sections/` read only from content; shared primitives in `src/components/`. `src/App.tsx` assembles the sections in the brief's order. The theme lands first so every section is built on it.

**Tech Stack:** Vite 8, React 19, TypeScript, Tailwind 4, shadcn/radix, framer-motion, vitest + Testing Library, `@fontsource`.

**Spec:** `docs/superpowers/specs/2026-12-22-react-rebuild-to-brief-design.md` (with `brief.md`, `direction.md`). Reference implementation for wording, demo data and interaction details: `cleared/index.html`.

## Global Constraints

- Copy is the brief's, verbatim, with curly apostrophes as the existing content files use. No invented numbers, testimonials or results; every statistic shows its source number.
- No company logos, wordmarks, brand fonts, product names, photographs, or the hiring company's name (existing build-time guard must stay green).
- Colours (light): Ink `#111111`, Paper `#FFFFFF`, Stone `#F4F2EF`, Mist `#E6E3DF`, Graphite `#5B5B5B`, Accent `#C8102E`, Cleared `#1F7A4D`, Caution `#B7791F`. Dark: ground `#0E0E0E`, text `#F5F5F5`, panels `#1A1A1A`, same accent.
- Accent only for key numbers, the blocked state, active states and the focus ring; never one coloured word inside a headline.
- Type: Inter Tight 600–700 headings (hero 56–72px desktop, ~40px phone, line-height ~1.05); Inter 17px / 1.6 body, max ~68ch. Sentence case; no tracked capitals, no eyebrows, no monospace labels.
- Shape: 12px radius on cards/panels, 1px Mist borders, no shadows (except focus ring), no gradients, no glows, no emoji. Line icons 18–20px (lucide-react).
- Motion plays once, except the ontology diagram, which loops (user decision 2026-12-22). All motion off under `prefers-reduced-motion`.
- Bands, in order: hero ink · day paper · problems stone · evidence paper (+ ink law band) · gap stone · layer paper · Q1 stone · try ink · benefits paper · why stone · CTA ink · footer.
- No "Email me" button (user decision). LinkedIn URL from `src/content/contact.ts`.
- Every control is keyboard-reachable; every button does something real.
- Test command: `npx vitest run <path>`; full suite `npm test`; build `npm run build`.

## Review Focus

1. **Dark mode on ink bands and panels**: ink bands, side panel and demo widget must stay readable with the `.dark` class set; Task 1 tests contrast in both modes.
2. **Reduced motion**: with `prefers-reduced-motion: reduce`, the layer stack is a flat list, the ontology stops looping, count-ups show final values; Tasks 8 and 12 test it.
3. **No-JS / initial render**: count-up final values and timeline totals are in the first render (CountUp renders the final value before animating); Task 4 tests totals text.
4. **Bottom sheet under 700px**: the layer panel renders as a sheet at narrow widths and Esc closes it, returning focus to the slab; Task 8 tests it.
5. **Demo state reset**: switching chips mid-expiry resets countdown and steps; Restore re-enables; Task 10 tests it.

---

### Task 1: Theme

**Files:**
- Modify: `src/styles/tokens.css`, `src/styles/globals.css`, `src/styles/tokens.test.ts`, `src/__tests__/compiled-css.test.ts`, `src/components/Section.tsx`, `src/components/ui/button.tsx`, `package.json`, `docs/spec/theme.md`

**Interfaces:**
- Produces: CSS tokens `--color-ink|paper|stone|mist|graphite|accent|cleared|caution|panel|on-band|on-band-muted` (+ `--color-on-cleared|on-blocked|on-review`, `--color-blocked` = accent, `--color-review` = caution) in `:root` and `.dark`; `--radius-card: 12px`; `--font-display: "Inter Tight"`, `--font-body: "Inter Variable"`. Classes `.band-paper`, `.band-stone`, `.band-ink`, `.h-hero`, `.h-section`, `.h-title`, `.lead`, `.card`, `.pill`, `.pill-outline`, `.badge-{cleared,blocked,review}`.
- `type Band = 'paper' | 'stone' | 'ink'` in `Section.tsx`.

- [ ] **Step 1: Write failing token tests** in `tokens.test.ts`:
  - `light tokens equal the direction`: `readTokens(css,'light')` gives `--color-ink` `#111111`, `--color-paper` `#ffffff`, `--color-stone` `#f4f2ef`, `--color-mist` `#e6e3df`, `--color-graphite` `#5b5b5b`, `--color-accent` `#c8102e`, `--color-cleared` `#1f7a4d`, `--color-caution` `#b7791f` (compare lowercase).
  - `dark tokens`: `--color-paper` `#0e0e0e`, `--color-ink` `#f5f5f5`, `--color-panel` `#1a1a1a`, `--color-accent` `#c8102e`.
  - Keep and adapt the contrast tests: ink and graphite ≥4.5 on paper and stone (both modes); on-band ≥4.5 on band; badge text ≥4.5 on each status colour; accent ≥3 on band and on paper (large numbers only).
  - Extend `contrast.ts` `toLinear` to accept hex if it only reads oklch.
- [ ] **Step 2: Run** `npx vitest run src/styles` → FAIL on token values.
- [ ] **Step 3: Rewrite `tokens.css`** with the direction values, the shadcn mapping pointing at them (`--primary: var(--color-ink)`, `--ring: var(--color-accent)`, `--radius: 12px`), dark block. Badge text: white on cleared and blocked, ink `#111111` on caution.
- [ ] **Step 4: Fonts**: `npm i @fontsource/inter-tight @fontsource-variable/inter && npm uninstall @fontsource-variable/geist @fontsource/hedvig-letters-serif`; import `inter-tight/600.css`, `inter-tight/700.css` and `@fontsource-variable/inter` in `globals.css`.
- [ ] **Step 5: Write failing compiled-CSS tests** in `compiled-css.test.ts` (replace the Studio-specific ones, keep the band-button and ink-band text tests):
  - `no gradients`: css does not match `/(linear|radial|conic)-gradient\(/`.
  - `no shadows except focus`: every `box-shadow:` value is `none` or inside a `:focus-visible` rule.
  - `no tracked capitals`: css does not match `/text-transform:\s*uppercase/`.
  - `headings use Inter Tight`: matches `/--font-display:\s*"Inter Tight"/`.
  - `cards use 12px radius`: matches `/--radius-card:\s*12px/`.
- [ ] **Step 6: Rewrite `globals.css`** classes listed in Produces: hero `clamp(2.5rem, 4vw + 1rem, 4.5rem)` / 1.05, section heading `clamp(2rem, 2.2vw + 1rem, 3rem)`, body 17px/1.6, `.lead` max-width 68ch, `.card` 12px radius 1px mist border, pills full-radius, focus ring 2px accent. Remove dot grid, crop marks, the Hallmark header comments, and `transition-all`. In `Section.tsx` rename band `paper-2` → `stone`; update every caller.
- [ ] **Step 7: Run** `npm test && npm run build` → all PASS.
- [ ] **Step 8: Rewrite `docs/spec/theme.md`** as a pointer to `direction.md` plus the token table.
- [ ] **Step 9: Commit** `feat(theme): direction palette, Inter Tight/Inter, 12px cards`.

### Task 2: Page shell, nav, footer, sources

**Files:**
- Modify: `src/content/types.ts`, `src/content/headlines.ts`, `src/content/sources.ts`, `src/content/contact.ts`, `src/components/Nav.tsx`, `src/components/Footer.tsx`, `src/components/AboutDialog.tsx`, `src/App.tsx`, `src/content/content.test.ts`, `src/components/__tests__/Nav.test.tsx`, `src/__tests__/App.test.tsx`

**Interfaces:**
- Produces: `SectionId = 'hero'|'day'|'problems'|'evidence'|'gap'|'layer'|'q1'|'try'|'benefits'|'why'|'talk'`; `nav: {id: SectionId; label: string}[]`; `headlines: Record<SectionId,string>`; `sources: Source[]` (ids 1–14); `DISCLAIMER`, `AI_NOTE` strings. DOM ids equal `SectionId`s.

- [ ] **Step 1: Failing tests**:
  - `content.test.ts › nav matches the brief`: labels `['The problem','Evidence','The gap','The layer','Q1 plan','Try it','Why me']` pointing to `problems, evidence, gap, layer, q1, try, why`.
  - `› sources are the brief's 14, numbered 1–14`, first label starts `Canto`, 14th `Vendor product pages`.
  - `› DISCLAIMER` equals the brief's footer sentence exactly ("Independent concept by Sagar Eidnani. Not affiliated … to validate with Technology.").
  - `Nav.test › shows "Sagar Eidnani · bDAM concept" and a "Get in touch" link to #talk`.
  - `App.test › sections render in brief order`: `document.querySelectorAll('main > section')` ids equal `['top'(hero),'day','problems','evidence','law','gap','layer','q1','try','benefits','why','talk']` (hero section id `top`).
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement** content changes and Nav/Footer/About (About opens a dialog with DISCLAIMER and AI_NOTE; footer lists both plus the 14 numbered sources with links). App renders placeholders for not-yet-built sections as the existing components; new ones are added by later tasks (test for order may stay red only for ids added later — mark it `it.todo` until Task 13, then re-enable).
- [ ] **Step 4: Run** `npm test` → PASS.
- [ ] **Step 5: Commit** `feat(shell): brief nav, sources and disclaimers`.

### Task 3: Hero

**Files:** Modify `src/content/headlines.ts` (`hero`), `src/sections/Hero.tsx`, `src/sections/HeroGraph.tsx`; Test `src/sections/__tests__/Hero.test.tsx`

**Interfaces:** Produces `hero = { context, headline, subhead, primary: {label:'See the problem', href:'#problems'}, secondary: {label:'Explore the layers', href:'#layer'}, tags: string[4] }`.

- [ ] **Step 1: Failing tests**: renders `context` once above the h1; h1 equals "Find the right asset. Know you're allowed to use it."; subhead starts "An agentic layer on the brand DAM, built on the Hyland platform"; both links with hrefs; four tags in brief order; graph SVG has `role="img"` and text nodes "Cleared to 31 Mar", "Contract expired", "Unpublished · CDN purged", "Scene7".
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement**: ink band, split layout; graph nodes Contract (DocuSign) → Asset A / Asset B → Market, Asset B → Scene7. Animation sequence plays once on mount with `DrawPath` (A turns cleared green, B turns accent red, arrow to Scene7); reduced motion shows the end state.
- [ ] **Step 4: Run** → PASS. **Step 5: Commit** `feat(hero): agentic-layer hero and expiry graph`.

### Task 4: A day in the life

**Files:** Modify `src/content/timeline.ts`, `src/sections/DayInLife.tsx`, `src/sections/Timeline.tsx`; Test `src/sections/__tests__/Timeline.test.tsx`

**Interfaces:** `timeline: TimelineStep[6]` (brief's six, minutes 15,60,10,20,35,10; lost on steps 2 and 4); `timelineTotals()` → `{ total:150, lost:80 }`; `threeWeeksLater: {title, body}`; `personaCaption` = "Composite persona built from published industry research and practitioner accounts."

- [ ] **Step 1: Failing tests**: six steps with brief text; totals text "150 min", "80 min", "~10 min" present on first render; "Three weeks later" card has class `card-alert`; activating step 3 (mock IntersectionObserver, existing stub) sets clock to `85 min` and bar has 3 segments with the 2nd `data-lost="true"`.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement**: sticky clock + stacked bar (ink work, accent lost) driven by IO activation. **Step 4: Run** → PASS. **Step 5: Commit**.

### Task 5: Five problems

**Files:** Modify `src/content/problems.ts`, `src/sections/Problems.tsx`; Test `src/sections/__tests__/Problems.test.tsx`

- [ ] **Step 1: Failing tests**: five titles in brief order ("Rights don't reach the channels." … "AI edits leave no trace."); each card is a disclosure button with `aria-expanded="false"`; clicking reveals "Who it hits" and "What it costs".
- [ ] **Step 2–4:** run FAIL, implement with radix `Collapsible` on stone band (not a uniform 3-column grid: one wide lead card + four), run PASS. **Step 5: Commit**.

### Task 6: Evidence, cases, law band

**Files:** Modify `src/content/stats.ts`, `src/content/cases.ts`, `src/sections/Evidence.tsx`; Create `src/sections/CaseCards.tsx`, `src/sections/LawBand.tsx`; Test `src/sections/__tests__/Evidence.test.tsx`

**Interfaces:** `stats: Stat[5]` values 13 (" days"), 60, 76, 48, 30 ("%") with sourceIds 1–5; `cases: Case[4]` Jockey(6), Clairol(7), Rainbow Shops "May 2026"(8), RomperJack "Nov 2026"(9); `aiAct = { date:'2 August 2026.', body }` sourceId 10. `LawBand` renders `<section id="law" class="band band-ink">`.

- [ ] **Step 1: Failing tests**: five stats each followed by a source ref "[n]"; note text verbatim; label "Allegations as reported" on case cards; LawBand date has class `text-accent` and is a heading.
- [ ] **Step 2–4:** FAIL → implement (CountUp for stats) → PASS. **Step 5: Commit**.

### Task 7: The gap and build-vs-buy

**Files:** Modify `src/content/tools.ts`, `src/sections/Gap.tsx`; Create `src/sections/BuildVsBuy.tsx`; Test `src/sections/__tests__/Gap.test.tsx`

**Interfaces:** `tools: Tool[6]` (brief order, Hyland first); `gapCallout` verbatim; `buildVsBuy = { criteria: ['Value','Feasibility','Effort','Risk'], recommended: {title, body}, notRecommended: {title, body}, openDecision }`.

- [ ] **Step 1: Failing tests**: six tool buttons; clicking "Snowflake Cortex" shows its strong-at and falls-short text and sets `aria-pressed="true"`; callout text verbatim; build-vs-buy shows "Recommended", "Not recommended", and "Open decision for Day 60 feasibility".
- [ ] **Step 2–4:** FAIL → implement → PASS. **Step 5: Commit**.

### Task 8: The layer (exploded stack, trace, ontology)

**Files:** Create `src/content/layers.ts`, `src/sections/LayerStack.tsx`, `src/sections/LayerPanel.tsx`, `src/sections/TraceWorkflow.tsx`; Modify `src/sections/Solution.tsx` (rename export to `Layer`, file `Layer.tsx`), `src/sections/OntologyDiagram.tsx`, `src/content/ontology.ts`; Delete `src/sections/ArchitectureStack.tsx` and its test; Test `src/sections/__tests__/LayerStack.test.tsx`, `TraceWorkflow.test.tsx`, `OntologyDiagram.test.tsx`

**Interfaces:**
- `interface Layer { id: number; title: string; does: string; components: string[]; actions: string[]; owner: string; release: string; rule?: string }`; `layers: Layer[7]` top→bottom per brief; `observability` string; `layerCaption`.
- `interface Trace { id: 'expire'|'search'|'upload'|'sharepoint'; label: string; steps: { layer: number; text: string }[] }`; `traces: Trace[4]` per brief.
- `LayerStack({ activeLayers?: number[], onOpen(id) })`, `LayerPanel({ layer: Layer|null, onClose })`, `TraceWorkflow` owns selected trace and passes `activeLayers` to the stack.

- [ ] **Step 1: Failing tests (LayerStack)**:
  - renders 7 slab buttons in order, first "Human experience layer", last "Systems of record";
  - "Explode the layers" toggles `data-exploded` on the stack;
  - ArrowDown from slab 1 focuses slab 2; Enter opens panel with headings "What it does", "Components", "What you can do here", "Owner", "Release"; Esc closes and refocuses the slab;
  - with `matchMedia('(max-width: 699px)')` true the panel has `data-variant="sheet"`;
  - with reduced motion the stack has `data-flat="true"` and no inline `transform`;
  - layer 6 panel shows "APIs for anything that must be predictable. MCP for agent reasoning."
- [ ] **Step 2: Failing tests (TraceWorkflow)**: four buttons with brief labels; clicking "A contract expires" lists 6 numbered steps, first contains "DocuSign term", and marks the matching slabs `data-active="true"`.
- [ ] **Step 3: Failing test (OntologyDiagram)**: with fake timers, the branch counter advances from "Branch 1 of 6" to "Branch 2 of 6" and wraps after 6 (loops); under reduced motion it does not advance.
- [ ] **Step 4: Run** → FAIL.
- [ ] **Step 5: Implement**: CSS 3D (`perspective`, `rotateX(55deg)`, `translateY` by index when exploded) with framer-motion spring; auto-explode on first `whileInView`; hover lift; observability rail; SVG path joining active slabs (no glow); radix `Sheet` for the narrow panel, `Dialog`-less side panel otherwise. Ontology placed below as "Inside layer 5: everything an asset is linked to." looping branch cycle.
- [ ] **Step 6: Run** → PASS. **Step 7: Commit** `feat(layer): exploded seven-layer stack, traces, looping ontology`.

### Task 9: What ships in Q1

**Files:** Create `src/content/q1.ts`, `src/sections/Q1Plan.tsx`; Test `src/sections/__tests__/Q1Plan.test.tsx`

**Interfaces:** `q1Cards: {title; body}[5]`, `contractRules` string, `roadmap: {release:'R1 (Q1)'|'R2'|'R3'; items: string[]}[3]`, `notDo: string[4]`, `risks: {risk; mitigation}[4]`.

- [ ] **Step 1: Failing tests**: five cards each tagged "Q1"; contract-rules strip starts "Signed DocuSign version is the record."; three roadmap columns; lists "What I'd deliberately not do" (4) and "Risks I'd manage" (4).
- [ ] **Step 2–4:** FAIL → implement on stone band (cards, then strip, then 3-column roadmap, then two lists side by side) → PASS. **Step 5: Commit**.

### Task 10: Try it

**Files:** Modify `src/demo/engine.ts`, `src/demo/assets.ts`, `src/demo/engine.test.ts`, `src/sections/TryIt.tsx`, `src/sections/AssetDetails.tsx`, `src/sections/AssetMatrix.tsx`; Create `src/sections/ExpiryView.tsx`, `src/sections/SharePointView.tsx`; Test `src/sections/__tests__/Demo.test.tsx`

**Interfaces:**
- `ChipId = 'legging-de' | 'genai' | 'expire' | 'sharepoint'`; `chips` labels exactly the brief's four.
- `searchAssets(chipId: 'legging-de'|'genai', { plain })` unchanged contract; `expiryAffected(): Result[]` (3 assets, one `status:'review'` with the ambiguous-term reason); `sharepointFiles: { id; name; suggested: Record<string,string> }[5]`.
- About 20 assets in `assets.ts`.

- [ ] **Step 1: Failing engine tests**: `assets.length` between 18 and 22; `expiryAffected()` length 3 with exactly one `review`; `sharepointFiles.length === 5`; the genai chip returns only assets with an AI edit.
- [ ] **Step 2: Failing UI tests**: tag "Synthetic demo data"; legging chip shows matrix and tiles with Cleared/Blocked/Needs review badges; "Compare with a plain search" toggle increases result count; clicking a tile opens details with "Why this result?"; expire chip shows policy "hard expiry, pre-approved by Legal", countdown, and "Run the expiry now" marks Unpublish → CDN purge → Owners notified done and enables "Restore"; Approve / Keep live / Escalate each update the decision text; switching chip and back resets the countdown and steps; SharePoint chip shows 5 "not governed" files, "Move to bDAM" shows pre-filled metadata and the leakage counter goes 5 → 4.
- [ ] **Step 3: Run** → FAIL. **Step 4: Implement** in an ink band with a framed window; port data and behaviour from `cleared/index.html` (`#view-search`, `#view-expire`, `#view-sharepoint`). **Step 5: Run** → PASS. **Step 6: Commit**.

### Task 11: Benefits

**Files:** Modify `src/content/benefits.ts`, `src/sections/Benefits.tsx`; Test `src/sections/__tests__/Benefits.test.tsx`

**Interfaces:** `benefits: Benefit[7]` metrics adoption · search success · time to find an asset · reuse · metadata quality · workflow completion · platform reliability; `guardrailMetrics: {metric; why; target}[3]` wrong-clear rate (target zero), wrong-block rate, SharePoint leakage.

- [ ] **Step 1: Failing tests**: 7 cards each with "Today" and "How a pilot proves it"; no `%` or digits in benefit cards (no invented numbers); 3 guardrail cards with "target zero" on wrong-clear.
- [ ] **Step 2–4:** FAIL → implement → PASS. **Step 5: Commit**.

### Task 12: Why me and the first 90 days

**Files:** Modify `src/content/career.ts`, `src/sections/WhyMe.tsx`; Create `src/sections/NinetyDays.tsx`; Test `src/sections/__tests__/WhyMe.test.tsx`

**Interfaces:** `pillars: Pillar[4]` order Product management, Marketing transformation, Data science and AI, Engineering; `whyStats` 15–20%, +8%, +3%, 7 years; `blend`; `plan90: PlanStep[3]` (30, 60, 90) with `points: string[]`; drop `needs` if unused.

- [ ] **Step 1: Failing tests**: lede verbatim; pillar order; no element with text matching /gap|weakness/i; stats show final values on first render; Day 30/60/90 columns with brief titles; caption verbatim; line has `data-progress` that becomes `"1"` after all three columns intersect; reduced motion → progress `"1"` immediately.
- [ ] **Step 2–4:** FAIL → implement 2×2 pillars, stats row, blend callout, 90-day line → PASS. **Step 5: Commit**.

### Task 13: Closing CTA, summary, assembly

**Files:** Modify `src/sections/ClosingCTA.tsx`, `src/Summary.tsx`, `src/App.tsx`, `src/__tests__/App.test.tsx`

- [ ] **Step 1: Failing tests**: CTA section id `talk`, heading "Let's talk about bDAM.", link "Connect on LinkedIn" with `contact.linkedin`, link "View one-page summary" to `?view=summary`, no "Email me"; `?view=summary` renders the summary with a print button; re-enable the section-order test from Task 2.
- [ ] **Step 2–4:** FAIL → implement → PASS. **Step 5: Commit**.

### Task 14: Theme and release audit

**Files:** Modify as findings require; `scripts/check-render.mjs` if needed.

- [ ] **Step 1:** `npm test && npm run build` → all PASS, name guard PASS.
- [ ] **Step 2:** `grep -rnE "gradient|box-shadow|uppercase|tracking-|font-mono|Hedvig|Geist|paper-2" src` → only focus-ring shadows remain.
- [ ] **Step 3:** `npm run check:render` (if headless Chrome runs in the sandbox) → no overflow at 375/768/1280/1440; else note it for the user.
- [ ] **Step 4:** Remove superseded content exports (`architecture`, `capabilities`, `needs`, `solutionIntro`) no longer imported; `npx tsc -b` clean.
- [ ] **Step 5: Commit** `chore: theme audit and cleanup`. Do not push.
