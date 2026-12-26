<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/maestro-mark-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/maestro-mark-light.svg" />
  <img src="docs/assets/maestro-mark-light.svg" alt="Maestro" width="96" height="96" />
</picture>

# Maestro

### Animated, accessible React UI library by Morse Technologies.

**Tokens. Atoms. Molecules. Organisms.**  
Built for crisp, keyboard-first interfaces with motion that respects your users.

[Quick Start](#quick-start) | [Preview](#preview) | [Entry Points](#entry-points) | [Theming](#theming) | [Development](#development)

**Read in:** [English](README.md) | [Español](README.es.md) | [中文](README.zh.md)

[![CI](https://github.com/suarezsp/maestro/actions/workflows/ci.yml/badge.svg)](https://github.com/suarezsp/maestro/actions/workflows/ci.yml)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![pnpm](https://img.shields.io/badge/pnpm-11-F69220?style=for-the-badge&logo=pnpm&logoColor=white)](https://pnpm.io)
[![Components](https://img.shields.io/badge/Components-91-0f0f0f?style=for-the-badge)](docs/COMPONENTS.md)
[![License](https://img.shields.io/badge/License-MIT-555555?style=for-the-badge)](LICENSE)

**MIT** | React 19 | TypeScript | 91 components | 447 CSS tokens | Zero theme provider required

</div>

---

> **Maestro** is the open-source React UI library created by [Morse Technologies](https://morsetechnologies.es). It packages **91 animated, accessible components** following Atomic Design (34 atoms, 31 molecules, 26 organisms), **447 W3C DTCG design tokens**, built-in i18n/intl formatters, form validation, and GSAP motion — all shipped with clean subpath exports and strict quality gates.

---

## Preview

Every screenshot below is rendered directly from Maestro's own showcase at 2× HiDPI using Playwright Chromium.

### Atoms & live controls (light & dark)

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/preview-atoms-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/preview-atoms-light.png" />
  <img src="docs/assets/preview-atoms-light.png" alt="Maestro Button and IconButton variants with live theme, RTL, density, and motion controls" width="840" />
</picture>
<br /><sub>Button and IconButton variants, tones, sizes, async morph, and hold-to-confirm action alongside theme, RTL, density, and motion toggles. Adapts automatically to GitHub light/dark mode.</sub>
</div>

### App shell (Topbar, Sidebar & Cards)

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/preview-shell-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/preview-shell-light.png" />
  <img src="docs/assets/preview-shell-light.png" alt="Maestro application shell combining folder-tab Topbar, collapsible Sidebar, and Cards" width="840" />
</picture>
<br /><sub>Folder-tab Topbar, collapsible Sidebar with remembered rail state, account menu, and summary Cards.</sub>
</div>

### DataGrid & Chart

<div align="center">
<img src="docs/assets/preview-datagrid-light.png" alt="Maestro DataGrid with 200 rows, column filters, and column picker in light mode" width="840" />
<br /><sub><code>DataGrid</code> — virtualization, per-column filters, pinned columns, and tabular numerals (light mode).</sub><br /><br />
<img src="docs/assets/preview-chart-dark.png" alt="Maestro custom SVG bar Chart with mode switcher and accessible data table toggle in dark mode" width="840" />
<br /><sub><code>Chart</code> — native SVG bar, line, area, and donut charts with a built-in accessible data table view (dark mode).</sub>
</div>

---

## What You Get

| Layer                 | Count          | Highlights                                                                                                                                                                                                                                         |
| --------------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Atoms**             | 34             | `Button`, `IconButton`, `Input`, `PasswordInput`, `NumberInput`, `Select`, `Checkbox`, `Radio`, `Switch`, `Slider`, `Badge`, `Chip`, `Avatar`, `Tooltip`, `CopyButton`, `SkipLink`, `Surface`, `Text`, motion primitives                           |
| **Molecules**         | 31             | `Field`, `Tabs`, `SegmentedControl`, `Toast`, `Menu`, `Popover`, `Card`, `Accordion`, `Pagination`, `DatePicker`, `FileUpload`, `OtpInput`, `Combobox`, `TagInput`, `Alert`, `Stepper`, `PageHeader`, `DescriptionList`                            |
| **Organisms**         | 26             | `Dialog`, `Sheet`, `Topbar`, `Sidebar`, `AppShell`, `CommandPalette`, `DataGrid`, `Table`, `Chart`, `Timeline`, `Calendar`, `TreeView`, `Form`, `NotificationCenter`, `SettingsPage`, `EmptyState`, `StateBoundary`, `DangerZone`                  |
| **Design tokens**     | 447            | 12-step `light-dark()` colour scales, semantic surfaces/ink, density spacing, typography, radii, exported as CSS, TypeScript (`MAESTRO_TOKENS`), and W3C DTCG JSON                                                                                 |
| **Utilities & hooks** | 8 entry points | SSR-safe hooks (`useControllableState`, `useMediaQuery`, `useDebouncedValue`, `useClipboard`, `useUnsavedChanges`, `useVirtualList`), i18n (`en` / `es`), `Amount` / `CompactNumber`, sync/async form validation (incl. Spanish fiscal validators) |

---

## Quick Start

### 1. Requirements

- **React 19** (`react@^19.0.0`, `react-dom@^19.0.0`)
- **Node.js** `^22.22.2` or `>=24.15.0` (this repository pins `24.15.0` via `.nvmrc`, `.node-version`, and `devEngines.runtime`)
- **pnpm** `11.22.0` (recommended via Corepack)

### 2. Install

```sh
pnpm add @morse/maestro react react-dom
```

### 3. Use

Import the components you need and the compiled stylesheet once at your app root:

```tsx
import { Button } from '@morse/maestro';
import '@morse/maestro/styles.css';

export function SaveAction() {
  return <Button>Save changes</Button>;
}
```

> **Note:** Maestro is a public MIT package under the `@morse` scope. Components are client components that rely on hooks and browser APIs for interactivity, but they are SSR- and hydration-safe: every component is audited with `renderToString` in `src/test/ssr.audit.test.tsx`, which runs as part of `pnpm test`.

---

## Entry Points

Maestro declares `"sideEffects": ["**/*.css"]` and exposes focused subpaths so bundlers keep only what you import:

| Import path                 | Exports                | Description                                                                          |
| --------------------------- | ---------------------- | ------------------------------------------------------------------------------------ |
| `@morse/maestro`            | 189 values · 233 types | Full barrel export across components, hooks, provider, and helpers                   |
| `@morse/maestro/atoms`      | 39 values · 51 types   | Atomic UI primitives and controls                                                    |
| `@morse/maestro/molecules`  | 48 values · 72 types   | Composed form, overlay, and navigation molecules                                     |
| `@morse/maestro/organisms`  | 34 values · 61 types   | Complex application blocks (`AppShell`, `DataGrid`, `Chart`, `CommandPalette`, etc.) |
| `@morse/maestro/provider`   | 4 values · 7 types     | `MaestroProvider` and `PortalProvider`                                               |
| `@morse/maestro/i18n`       | 6 values · 6 types     | `LocaleProvider`, `useLocale`, and built-in `en` / `es` message catalogs             |
| `@morse/maestro/intl`       | 14 values · 7 types    | `Amount`, `CompactNumber`, `useIntl`, and decimal formatters                         |
| `@morse/maestro/validation` | 14 values · 10 types   | `useForm`, `useField`, core validators, and fiscal validators                        |
| `@morse/maestro/styles.css` | CSS                    | Complete token layer and component styles with lowered `light-dark()`                |

---

## Theming

Every component is styled exclusively through CSS custom properties (enforced by automated tests). No theme provider is required:

```html
<html data-theme="light">
  <!-- Nested themes recompute all colour tokens locally -->
  <section data-theme="dark">...</section>
</html>
```

- **Light & dark mode** via `data-theme="light"` / `data-theme="dark"` (compiled stylesheet lowers `light-dark()` so nested themes work cleanly).
- **Density scaling** (`compact`, `comfortable`, `spacious`), **RTL layout**, **reduced motion**, **high contrast** (`prefers-contrast: more`), and **forced colors** (`forced-colors: active`).
- **447 public tokens** documented in [`docs/TOKENS.md`](docs/TOKENS.md) and exported in `src/styles/tokens.dtcg.json`.

---

## Quality & Metrics

| Metric                              | Value                                 | Notes                                                                                   |
| ----------------------------------- | ------------------------------------- | --------------------------------------------------------------------------------------- |
| **Library JS** (`dist/maestro.js`)  | `13.81 kB` raw · **`5.33 kB` gzip**   | Budget `<= 85 kB` gzip (`pnpm check:bundle`)                                            |
| **Stylesheet** (`dist/maestro.css`) | `211.08 kB` raw · **`33.52 kB` gzip** | Budget `<= 40 kB` gzip (`pnpm check:bundle`)                                            |
| **Unit & a11y tests**               | **158** test files                    | Vitest, Testing Library, `vitest-axe`                                                   |
| **Storybook stories**               | **94** story files                    | Storybook 11 with a11y, theme, density, RTL & motion toolbars                           |
| **Playwright E2E specs**            | **12** spec files                     | Chromium, WebKit, Firefox & reduced-motion Chromium                                     |
| **CI matrix**                       | Node `22.22.2` & `24`                 | `lint`, `format:check`, `check:commit`, `typecheck`, `test`, `build`, `build:storybook` |

See [`docs/BROWSER_SUPPORT.md`](docs/BROWSER_SUPPORT.md) and [`docs/SCREEN_READER_AUDIT.md`](docs/SCREEN_READER_AUDIT.md) for current compatibility and accessibility details.

---

## Development

`pnpm` automatically runs repository scripts on Node **24.15.0** (`devEngines.runtime`).

```sh
pnpm install              # install dependencies
pnpm dev                  # run the interactive showcase
pnpm storybook            # open Storybook on http://localhost:6006
pnpm build                # build library (dist/) and showcase (showcase-dist/)
pnpm build:storybook      # build static Storybook
```

### Verification & checks

```sh
pnpm lint                 # ESLint (incl. jsx-a11y)
pnpm format:check         # Prettier check
pnpm typecheck            # TypeScript project references check
pnpm test                 # Vitest unit & accessibility tests
pnpm check:bundle         # verify gzip bundle size budgets & sideEffects
pnpm check:exports        # verify package exports
pnpm tokens:check         # ensure generated tokens match CSS source
pnpm api:check            # verify public API surface snapshot
pnpm pack:check           # build library and run pnpm pack --dry-run
pnpm smoke:install        # smoke-test packed tarball install
```

### Browser tests (Playwright)

```sh
pnpm exec playwright install chromium webkit firefox
pnpm test:e2e
pnpm exec playwright test --project=chromium
```

Traces are retained on failure. In CI, install browsers with `pnpm exec playwright install --with-deps`.

---

## Project Structure

```text
src/
  components/
    01-atoms/        34 atomic controls and motion primitives
    02-molecules/    31 composed controls, overlays, and feedback molecules
    03-organisms/    26 complex widgets (AppShell, DataGrid, Chart, Form, etc.)
  hooks/             Public SSR-safe React hooks
  i18n/              LocaleProvider and built-in en / es catalogs
  intl/              Amount, CompactNumber, and locale-aware formatters
  motion/            GSAP motion system and reduced-motion utilities
  provider/          MaestroProvider and PortalProvider
  showcase/          Interactive demo showcase used for E2E & screenshots
  styles/            CSS tokens, palette, density, print, and DTCG output
  validation/        useForm, useField, core & fiscal validators
docs/                Component guides, tokens, audits, release & assets
e2e/                 Playwright cross-browser specifications
scripts/             Bundle, export, token, API snapshot, and commit checks
```

### Documentation

- [`docs/COMPONENTS.md`](docs/COMPONENTS.md) — full component catalog
- [`docs/TOKENS.md`](docs/TOKENS.md) — design tokens and theming
- [`docs/HOOKS.md`](docs/HOOKS.md) — public hooks API
- [`docs/DATAGRID.md`](docs/DATAGRID.md) & [`docs/CHART.md`](docs/CHART.md) — complex organism guides
- [`docs/BROWSER_SUPPORT.md`](docs/BROWSER_SUPPORT.md) & [`docs/SCREEN_READER_AUDIT.md`](docs/SCREEN_READER_AUDIT.md) — support & accessibility audits
- [`docs/PUBLISHING.md`](docs/PUBLISHING.md) & [`docs/VERSIONING.md`](docs/VERSIONING.md) — release & versioning policy
- [`CHANGELOG.md`](CHANGELOG.md) & [`CONTRIBUTING.md`](CONTRIBUTING.md) — history & contribution guide

---

## Brand Assets

Vector assets live in [`docs/assets/`](docs/assets/) (excluded from the npm tarball):

- **Horizontal lockup:** `logo-light.svg` · `logo-dark.svg` (`278×64`)
- **1:1 square mark:** `maestro-mark-light.svg` · `maestro-mark-dark.svg` (`256×256`, transparent background)

---

## Contributing & License

Contributions are welcome — see [`CONTRIBUTING.md`](CONTRIBUTING.md). Commit subjects follow `type,scope: summary` (checked by `pnpm check:commit`).

**MIT** — Copyright © 2026 Morse Technologies. See [`LICENSE`](LICENSE) and [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/maestro-mark-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/maestro-mark-light.svg" />
  <img src="docs/assets/maestro-mark-light.svg" alt="Maestro mark" width="28" height="28" />
</picture>

**Maestro** by [Morse Technologies](https://morsetechnologies.es) | React 19 | TypeScript | MIT

</div>
