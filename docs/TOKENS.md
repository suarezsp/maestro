# Tokens & Theming (#18)

Maestro styles every component exclusively through CSS custom properties defined in `src/styles/palette.css` and `src/styles/tokens.css` (enforced by `tokensOnly.test.tsx`).

## Public Token Categories

All **454** public tokens are exported as typed TypeScript names in `MAESTRO_TOKENS` (`src/styles/tokens.generated.ts`) and W3C DTCG JSON (`src/styles/tokens.dtcg.json`).

| Category                    | Prefix / Examples                                                                                                                    | Purpose                                                           |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| **Colour scales**           | `--base-0..12`, `--primary-1..12`, `--danger-1..12`, `--success-1..12`, `--warning-1..12`, `--info-1..12`, `--accent-1..12`          | 12-step `light-dark()` ramps + `--{tone}-contrast`                |
| **Semantic surfaces & ink** | `--bg-page`, `--bg-surface`, `--bg-raised`, `--text-strong`, `--text-primary`, `--text-secondary`, `--border-subtle`, `--focus-ring` | Light, dark, `prefers-contrast: more` and `forced-colors: active` |
| **Spacing & controls**      | `--space-1..12`, `--control`, `--field`, `--hit-target` (`44px`)                                                                     | Density-scaled rhythm (`compact` / `comfortable` / `spacious`)    |
| **Typography**              | `--fs-*`, `--lh-*`, `--font-sans`, `--font-mono`                                                                                     | Type scale & line heights                                         |
| **Radii & borders**         | `--radius-sm..xl`, `--radius-full`, `--border-width`, `--focus-width`, `--focus-offset`                                              | Nested radius harmony                                             |
| **Motion**                  | `--dur-instant`, `--dur-fast`, `--dur-base`, `--dur-expand` (`360ms`), `--dur-fluid` (`432ms`), `--ease-out`                         | Single source of truth bridged to GSAP via `sec()`                |
| **Z-index ladder**          | `--z-base`..`--z-tooltip`                                                                                                            | Overlay stacking without magic numbers                            |
| **ScrollMeter**             | `--sm-inset`, `--sm-pt`, `--sm-gap`                                                                                                  | Top scroll progress bar inside `ScrollArea` and fields            |

## Custom Brand Theming

Override the primary ramp on `:root` or any `[data-theme]` island:

```css
:root {
  --primary-9: light-dark(#1a63a8, #1a63a8);
  --primary-10: light-dark(#015498, #2d73ba);
  --primary-11: light-dark(#235c96, #79b0eb);
  --primary-contrast: #ffffff;
}
```

Run `pnpm vitest run src/styles/contrast.test.tsx` after changing any palette step to guarantee WCAG 2.1 AA contrast (`>= 4.5:1` text, `>= 3.0:1` focus/UI).
