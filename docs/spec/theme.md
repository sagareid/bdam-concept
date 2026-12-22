# Theme

Source of truth: `direction.md` (premium athletic minimalism). This replaces the earlier Hallmark "Studio" theme (2026-12-22).

Tokens live in `src/styles/tokens.css`; values and contrast are tested by `src/styles/tokens.test.ts`; the compiled CSS is checked for gradients, shadows, tracked capitals, fonts and radius by `src/__tests__/compiled-css.test.ts`.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--color-ink` | #111111 | #F5F5F5 | text, primary buttons |
| `--color-paper` | #FFFFFF | #0E0E0E | main ground |
| `--color-stone` | #F4F2EF | #141414 | alternate band |
| `--color-panel` | #FFFFFF | #1A1A1A | cards, panels |
| `--color-mist` | #E6E3DF | #2E2E2E | 1px borders, dividers |
| `--color-graphite` | #5B5B5B | #A8A8A8 | secondary text |
| `--color-accent` | #C8102E | #C8102E | key numbers, blocked, active, focus. Under 5% of a screen; large text only on ink |
| `--color-cleared` | #1F7A4D | same | cleared / allowed only |
| `--color-caution` | #B7791F | same | needs review only (ink text on it) |
| `--color-band` | #111111 | #151515 | ink bands (dark value keeps accent at 3:1) |

Legacy names (`paper-2`, `paper-3`, `paper-hi`, `ink-2`, `muted`, `rule`, `review`, `accent-ink`) are aliases with the same values, kept until old components are rewritten.

Type: Inter Tight 600/700 headings (hero `clamp(2.5rem, 4vw + 1rem, 4.5rem)`, line-height 1.05), Inter 17px / 1.6 body, measure 68ch. Self-hosted via `@fontsource`. Sentence case, no tracked capitals, no eyebrows, no mono labels.

Shape: 12px radius on cards and panels, 1px mist borders, pill buttons, no shadows, gradients or glows.
