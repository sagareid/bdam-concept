# Theme: Hallmark "Studio"

Chosen by the user on 2026-12-20 from Hallmark v2.0.0's deal (2/3, seed `cleared-rights-aware-brand-dam-9646·64ae6cee·2026-12-20·r0`; the other two were Sport and Specimen). It replaces the spec's "Look and feel" palette and type. Everything else in `bdam-lovable-prompt.md` still holds.

The theme's own description: a design studio's proof sheet caught mid-build. Cool studio-white paper with an ink dot grid, blue-black ink, Hedvig Letters Serif headings over a Geist body, crop marks on printed pieces, and one cadmium orange that fills the main action and draws construction guides.

Tokens live in `src/styles/tokens.css`. Contrast is checked by `src/styles/tokens.test.ts`.

## Colour (light)

| Token | Value | Role (spec role it replaces) |
|---|---|---|
| `--color-paper` | oklch(97.2% 0.006 215) | page ground (paper) |
| `--color-paper-2` | oklch(94% 0.009 215) | alternate band (stone) |
| `--color-paper-3` | oklch(90.5% 0.011 215) | hover/pressed surface |
| `--color-paper-hi` | oklch(99% 0.004 215) | cards, sheets, panels |
| `--color-ink` | oklch(16% 0.032 250) | text, ink bands (ink) |
| `--color-ink-2` | oklch(34% 0.022 245) | running text |
| `--color-muted` | oklch(49% 0.018 240) | labels, captions (graphite) |
| `--color-rule` | oklch(84% 0.010 225) | rules, borders (mist) |
| `--color-accent` | oklch(68% 0.172 50) | cadmium orange: primary action fill, construction guides, scroll bar (accent) |
| `--color-accent-ink` | oklch(16% 0.032 250) | text on the accent |
| `--color-focus` | oklch(52% 0.15 48) | focus ring |
| `--color-cleared` / `--color-on-cleared` | oklch(50% 0.12 150) / paper-hi | Cleared badge |
| `--color-blocked` / `--color-on-blocked` | oklch(52% 0.19 27) / paper-hi | Blocked badge |
| `--color-review` / `--color-on-review` | oklch(62% 0.14 70) / ink | Needs review badge |

Dark mode (Studio ships light only, so this is derived): paper oklch(17% 0.02 250), paper-2 21.5%, ink oklch(95% 0.006 215), muted 72%, same orange; status colours at L70 with ink text. Full values are in `tokens.css`.

## Type

- Display: Hedvig Letters Serif 400 (its only weight), tracking -0.022em, line-height about 1.0, sentence case. Used for headings, big figures and the wordmark only, never running text.
- Body: Geist 400/500, line-height 1.55, 17px.
- Labels and captions: Geist 500, a step smaller, sentence case, muted. No mono, no tracked capitals.
- Both fonts are self-hosted through `@fontsource` (no Google Fonts request).

## Surfaces and controls

- Dot-grid proof ground (24px dots) only on the hero, nav and footer, fading out before the next section.
- Crop marks on printed pieces: cards, the demo sheet, the detail panel, focused fields.
- Orange draws construction: thin guides and redlines (the hero graph, the ontology, the architecture stack). Orange is never used for type or a large field.
- Rules: 1px rule between rows, 1px ink rule opening a set. Radius 3px.
- One shadow (`--shadow-sheet`), for paper objects only: the demo sheet and the detail panel.
- Bands: paper, paper-2, or one ink band with paper type. Never an orange field.
- Buttons: printed controls, 48px tall, 1px ink border with an inset second rule. The primary is filled orange with ink text. One primary style on the page.

## Motion

Guides draw in once along their length. State changes take 220ms with an ease-out curve. Under reduced motion the full construction shows, still.

## Decisions where Hallmark's Floor and the spec disagree

The Floor is Hallmark's set of rules that can't be waived. The spec's content rules still win: copy, numbers, sources, disclaimers and section order. Where the two disagree on presentation, the Floor wins.

1. **No middle-dot strings (Floor 10).** The spec's "Sagar Eidnani · bDAM concept", "R1 · Rights…" and the hero tag row are laid out as separate elements (name, then a muted label; release tag as its own badge) instead of text joined with "·". The words don't change.
2. **No eyebrow above the hero headline (Floor 9).** The spec's "small line" ("A product concept for the Senior Product Manager, Brand DAM role") sits below the subhead as a muted caption.
3. **Lean hero (Floors 12–13).** The headline, subhead and two actions are visible at 1280×800. The four capability tags move below the actions in a quiet row, and the knowledge graph sits to the right.
4. **No hand-drawn browser or OS window (Floor 11).** The demo sits on a crop-marked paper sheet with a plain title row, not fake window chrome.
5. **Pills become printed controls.** The spec's pill buttons use Studio's 3px printed-control style.
6. **Shadow.** The spec's "no drop shadows" gives way to Studio's single sheet shadow, used only on the demo sheet and the detail panel.
7. **No photography.** Hallmark's photo library is not used, because the spec bans photography. Imagery is SVG only: graphs, diagrams and abstract garment silhouettes.
