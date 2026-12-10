---
name: rules-styling
description: Styling and design-token rules for fastoria-next — use the Tailwind v4 tokens/utilities in src/app/globals.css, the agreed additive token policy (keep simplified tokens, add reference names as same-value aliases), port missing type scale/spacing/shadows/utilities on demand, and avoid hardcoded colors. Use when editing classNames, tokens, utilities, or fonts.
---

# Rules: Styling & Tokens

Load this skill when editing `className`s, `src/app/globals.css`, fonts, or
reusable utility classes. For where a page lives, read `page-structure` first.

## Token policy (agreed)

`src/app/globals.css` currently defines a **simplified** token set (`bg`,
`surface`, `bg-accent`, `bg-subtle`, `foreground`, `foreground-accent`,
`primary-accent`, `secondary-accent`, `tertiary-accent`, `tertiary-subtle`,
`yellow`, `mint`, `cyan`, plus `--font-space-grotesk` / `--font-inter` /
`--font-jetbrains-mono`).

- **Keep those tokens.**
- Converted components use **reference token names**. When a class needs a
  reference token the target lacks, add the reference token **under its
  reference name with the same value** (compat alias). Do not rewrite every
  class, and do not create two names with different values.
- Add only what the current page uses; `css-theme-conversion` can fold the full
  set in later. Report what you added.

### Color map (reference → value → existing target token)

| Reference | Value | Existing target |
| --- | --- | --- |
| `--color-canvas-bg` | `#E8E8E2` | `--color-bg` |
| `--color-surface-white` | `#FFFFFF` | `--color-surface` |
| `--color-surface-container-low` | `#F3F3F3` | `--color-bg-subtle` |
| `--color-surface-container` | `#EEEEEE` | `--color-bg-accent` |
| `--color-on-surface` | `#1B1B1B` | `--color-foreground` |
| `--color-on-surface-variant` | `#434933` | `--color-foreground-accent` |
| `--color-primary` | `#4E6700` | `--color-primary` |
| `--color-primary-container` | `#C7FF01` | `--color-primary-accent` |
| `--color-secondary` | `#752DD9` | `--color-secondary` |
| `--color-tertiary` | `#BE023B` | `--color-tertiary` |
| `--color-tertiary-container` | `#FFE6E7` | `--color-tertiary-subtle` |
| `--color-electric-yellow` | `#FFE600` | `--color-yellow` |
| `--color-punch-coral` | `#FF4365` | `--color-tertiary-accent` |
| `--color-vivid-mint` | `#22C55E` | `--color-mint` |
| `--color-electric-cyan` | `#38BDF8` | `--color-cyan` |
| `--color-soft-lilac` | `#C4B5FD` | `--color-secondary-accent` |

## Missing token groups — port verbatim on demand

The target does not yet contain the reference type scale, spacing, or shadows.
The first page that needs them adds the exact blocks from
`../fastoria/src/global.css`:

- `--font-headline-*`, `--font-label-*`, `--font-body-*`
- `--text-*` (+ `--line-height`, `--letter-spacing`, `--font-weight`)
- `--spacing-gutter`, `--spacing-margin`, `--spacing-margin-mobile`
- `--shadow-neo-xs` … `--shadow-neo-xl`

Port these reusable classes exactly when first used (keep selector names):
`.neo-card`, `.neo-btn-primary`, `.neo-btn-secondary`, `.ticker-track` +
`@keyframes textTicker`, `.material-symbols-outlined`.

## Usage rules

- Prefer tokens/utilities over hardcoded hex when a token exists.
- Tailwind v4 + `globals.css` only — no CSS modules, no styled-components.
- Keep `@import "tailwindcss";` and `@import "./font.css";` at the top of
  `globals.css`. Do not add remote Google Fonts `@import` lines.
- Compose classes like the reference (`... ${className}`.trim()) and keep the
  visual result identical.
- Do not restyle: preserve spacing, borders, shadows, rotation, and colors.
- Edit `globals.css` additively and minimally; report added tokens/utilities so
  `css-theme-conversion` can reconcile.
