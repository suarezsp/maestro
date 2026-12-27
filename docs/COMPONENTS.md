# Maestro Component Usage Guide (#90)

Every component follows the Maestro design contract: tokens-only styling, zero blurred drop shadows, zero gradients, `>= 44px` hit targets, RTL logical properties, `prefers-reduced-motion` / `data-motion` support, and SSR safety.

## D1 — Atoms (`@morse/maestro/atoms`)

- **`Button` / `IconButton`**: Use for actions; use `loading` for async work and `importantAction` + `onHoldFallback` for destructive confirmation. Do not use for page navigation (use `Link`).
- **`Input` / `Textarea` / `PasswordInput` / `NumberInput`**: Always provide a visible `label` (floating label; never placeholder-only). Pair with `Field` or `Form` for errors.
- **`Select` / `Checkbox` / `RadioGroup` / `Radio` / `Switch` / `Slider` / `RangeSlider`**: Native/APG keyboard maps (`Arrow` keys, `Space`, `Home`/`End`). Use `Slider` for a single scalar value (supports magnetic `stops`); use `RangeSlider` for two-bound intervals (horizontal or vertical, optional `marks`, `minGap`).
- **`Label` / `FieldMessage`**: Primitive form label and inline hint/error message used inside custom fields and `Field`. Pair via `htmlFor` / `id` and `aria-describedby`. Motion: none.
- **`Icon`**: Renders registered Maestro SVG glyphs (or custom `IconSource`) with currentColor stroke and consistent bounding boxes. Do not use decorative icons without `aria-hidden`. Motion: none.
- **`ScrollArea` / `ScrollMeter`**: Use `ScrollArea` for scrollable panels without native scrollbars; automatically keyboard-focusable when no focusable child exists.
- **Display & Feedback**: `Badge`, `Chip`, `Avatar`, `AvatarGroup`, `StatusDot`, `Progress`, `Spinner`, `Skeleton`, `Tooltip`, `Kbd`, `Divider`, `Surface`, `Text`. `AvatarGroup` stacks related avatars with overflow counting (provide `label` for accessibility).
- **Text & Number Motion**: `AnimatedNumber` (tabular counting transition for KPIs/totals; do not use for rapidly streaming raw IDs), `TextSwap` (crossfade/slide replacement when short labels or status strings change), and `TextReveal` (entrance reveal for headings/hero copy). All respect `prefers-reduced-motion` and `data-motion="none"`. Motion: subtle/expressive.

## D2 — Molecules (`@morse/maestro/molecules`)

- **Navigation & Selection**: `Tabs` (`TabList`, `Tab`, `TabPanel`; arrow roving, Flip indicator), `SegmentedControl` (single/multiple), `Breadcrumbs`, `Pagination` + `LoadMore`, `Stepper`, `Accordion`.
- **Overlays & Pickers**: `Menu`, `AccountMenu` (avatar/name trigger bound to a `Menu` for profile, theme and sign-out actions; Escape closes and returns focus), `Popover`, `Combobox`, `DatePicker`, `DateRangePicker`, `SearchField`, `TagInput`, `OtpInput`, `FileUpload`, `DropZone` (drag-and-drop file target with click-to-browse fallback, preview and 44px remove button; do not use when a compact button suffices), `Rating`.
- **Layout, Stacks & Controls**: `Card` + `CardStack` (swipeable/stacked card deck with keyboard/pointer controls), `ViewStack` / `View` (directional slide/fade transitions between sibling views without changing page scroll), `AutoHeight` (smoothly animates container height when content changes; respects reduced motion), `BulkBar` (contextual action bar for selected table/list rows; use with `useSelection`, Escape or clear button clears selection), `NotchPanel` + `NotchSlider` + `NotchModes` (expandable compact control surface anchored to an edge notch with continuous slider and discrete mode switcher; see `docs/GOOEY.md`).
- **Feedback & Fluid Motion**: `Alert`, `Toaster` / `toast`, `Field`, `GooeyActions`, `GooeyMorph`, `GooeySearch` (see `docs/GOOEY.md`).

## D3 — Organisms (`@morse/maestro/organisms`)

- **Overlays & Chrome**: `Dialog` (modal alertdialog/dialog with focus trap & Escape return), `Sheet` (draggable edge drawer), `Topbar`, `Sidebar`, `BottomNav`, `Toolbar` + `ToolbarSeparator`, `CommandPalette`, `AppShell` (full application frame combining skip link, topbar, sidebar, main landmark and optional bottom nav), `NotificationCenter` (grouped inbox/activity feed with unread badge and mark-all-read), `SettingsPage` (sectioned preference rows built for keyboard-friendly forms), `ConsentBanner` (non-blocking cookie/privacy consent surface with granular category toggles; persist user choice and never trap focus).
- **Data & Workflows**: `Table`, `DataGrid` (sortable, filterable, resizable columns with keyboard arrow resize and cell editing; use `Table` for simpler static tables), `Chart` (accessible token-themed bar/line/area charts with tabular summaries), `Calendar`, `Carousel` (scroll-snap slide carousel with prev/next buttons, 24px non-overlapping pagination dots and keyboard support), `TreeView` (hierarchical disclosure tree with roving Arrow navigation and RTL-mirrored chevrons), `List` + `useVirtualList`, `ReorderList`, `Form` (top error summary + draft persistence), `DangerZone` (type-to-confirm + hold-to-action + dialog fallback), `OnboardingChecklist` / `OnboardingTour` (step-by-step setup checklist and anchored product tour with Escape dismissal), `SwipeRow` / `PullToRefresh` (touch/pointer gesture wrappers with explicit button fallbacks for keyboard and assistive tech), `EmptyState`, `StateBoundary` + `SkeletonPreset`.

## Component Doc Template (for new components)

1. **When to use / When not to use**
2. **Props** (sourced from exported TypeScript `*Props` interface)
3. **States & Variants** (default, hover, focus-visible, active, disabled, loading, invalid, selected)
4. **Accessibility & Keyboard Map** (roles, ARIA attributes, Tab/Arrow/Enter/Space/Escape)
5. **Motion Level** (`subtle` / `expressive` / `none` + reduced-motion fallback)

## Portal container for overlays (#101)

Menu, Popover, Tooltip, Select, Dialog, Sheet and ImageZoom render through a portal into `document.body` by default.
When a host owns a modal layer (for example a Base UI sheet with its own portal scope) or a nested `data-theme` scope,
portalling to `body` puts the overlay outside that layer: it can become inert, an outside-press check can dismiss the host
modal, and it renders with the root theme.

- `<PortalProvider container={element}>` sets the container for every descendant overlay.
- `<MaestroProvider portalContainer={element}>` does the same at the root.
- `portalContainer` on an individual overlay overrides both.
- Pass the element itself, typically from a callback ref kept in state: `const [el, setEl] = useState<HTMLElement | null>(null)`.
  Overlays follow the container when it changes. `null` / `undefined` falls back to the parent provider, then `document.body`.
- A nested provider with a container overrides the outer one; submenus portal where their root menu does.

Give the container no `transform`, `filter` or `contain` that would turn it into the containing block for fixed positioning,
unless the overlays should be positioned relative to it.

## Embedding Maestro in a host that owns the theme (#102)

By default `MaestroProvider` writes `data-theme`, `data-density`, `data-motion` and `dir` on
`document.documentElement`. A host that manages its own theme (for example one that removes `data-theme` for "system")
should mount `<MaestroProvider target="none">`: it renders no wrapper and never writes those attributes, so the host keeps
full control. Components read the theme from the nearest `[data-theme]` ancestor, so the host only has to set it on
`<html>` or on its own root.

- `theme` is the initial preference, and later changes to the prop are followed.
- `onThemeChange` is called when the theme changes through `useMaestro().setTheme`, so a controlling host can update its state.
- With `target="document"`, unmounting the provider or switching it to another target restores the attributes
  `<html>` had before the provider first wrote them.
- Overlays opened inside a host modal or a nested theme scope can be portalled into that container with
  `PortalProvider` (see above).

## Print stylesheet (#103, C8)

`@morse/maestro/styles.css` ships `@media print` rules for documents, receipts and invoices:

- Light colours on white paper whatever the screen theme (`color-scheme: light` on `:root` and every `[data-theme]`).
- No shadows, and animations and transitions are off.
- Scrims, toasts, tooltips, menus and select lists are hidden. Mark one with `data-print="show"` to keep it on paper.
- `data-print="hide"` opts a region out of printing (navigation, toolbars, action bars).
- Sticky bars (`.m-bulk`, `.m-bottom-nav`, list headers) print in place; `data-print-static` does the same for host elements.
- Rows, figures and cards avoid breaking across pages; `data-print-keep` does the same for host blocks.
- Link URLs are printed after external links only when the host opts in with `data-print-urls` on `<html>` or an ancestor.

- **`DescriptionList` / `DescriptionItem`** (#104): label/value pairs for record detail views (invoice sheet, receipts, stock items, settings). Use it instead of hand-written `dl` markup; do not use it for multi-column tabular data (`Table`, `DataGrid`). `layout="rows" | "stacked" | "inline"`; rows and inline stack in containers narrower than 28rem (`@container`). `numeric` uses tabular figures and aligns to the end in rows; `align="end"` forces it. `dividers` adds hairlines; empty values show `emptyPlaceholder` (default "—"). Semantic `dl` / `dt` / `dd`. Motion: none.

- **`Timeline`** (#105): activity history, document status history and audit trails. Use it when events have a chronology worth marking; use `List` for plain feeds. Semantic `ol` with `<time datetime>` when `dateTime` is given. Marker tone is never the only signal: each marker shows an icon (per tone) or `marker` text, plus a screen-reader status. `state="current"` sets `aria-current="step"`; `state="pending"` uses a dashed marker and connector. Connector on the inline-start side (RTL safe). `empty` for no items. Motion: none.

- **`SkipLink`** (#107, WCAG 2.4.1): a link to the main content that is visually hidden until it receives keyboard focus, then appears at the top inline-start corner. Put it first in the tab order and point `href` at the main landmark; activating it moves focus there (the target gets `tabindex="-1"` if it is not focusable). `AppShell` renders one by default as its first focusable element: `skipLink={false}` removes it, `skipLinkLabel` overrides the catalog text ("Skip to content" / "Saltar al contenido") and `mainId` sets the `id` of `main`. Hidden in print. Motion: none.

- **`Amount`** (#108, C10.5): money amount in the reader's language, with tabular figures and no line break, for totals, tables and record details. Pass the exact decimal string from the API (`value="12345678901234567.89"`) so no digit is lost through a float; `currency` is the ISO 4217 code. Negative amounts keep their locale sign. `formatNumber`, `formatCurrency`, `formatPercent` and the `useIntl` helpers accept decimal strings too; invalid input is returned as typed. `formatDate` treats date-only strings (`"2026-11-29"`) as calendar days and formats them in UTC unless `timeZone` is given, so they do not move to the previous day west of UTC. Motion: none.

- **`PageHeader`** (#109): top of a list or detail screen. `title` renders an `h1` (`headingLevel` 2 or 3 when the screen already has one), `description` is one line of purpose, `eyebrow` sits above the title (breadcrumbs, document kind), `actions` sit at the inline end on containers of 40rem or more and stack below the title when narrower (`@container`), and `children` go under the title row (tabs, status filters, search). Put the prominent action last. Use `Topbar` for app chrome and the dialog `title` for dialogs. Motion: none.

- **Validation: Spanish tax ids and IBAN** (#112): `isSpanishTaxId` checks a DNI, NIE or CIF with its control character; `isIban` runs the ISO 13616 mod-97 check for any country (a Spanish IBAN must be 24 characters). Both ignore spaces, dots, dashes and case (`normalizeId`), and `formatIban` prints groups of four. `spanishTaxId(message?)` and `iban(message?)` are `FieldValidator<string>` factories for `useField` / `useForm`; they skip empty values, so pair them with `required`. The server must check again.

- **`CopyButton`** (#113): copies identifiers, IBANs, payment references or links. An `IconButton` with the `copy` icon that swaps to a check on success or an x on failure for `timeout` ms (default 2000); the result is announced through a polite live region. `value` is a string or a function. Labels default to the locale catalog ("Copy" / "Copiar"). Uses `navigator.clipboard.writeText` with a textarea fallback and reports failure through `onError` instead of throwing. Put it next to the value it copies. Motion: subtle.

- **Disabled form molecules** (#114, B5): `Combobox` (also its `native` variant), `DatePicker`, `DateRangePicker`, `TagInput` and `FileUpload` accept `disabled`. A disabled control cannot be focused or edited, does not open its popover, is dimmed with `--opacity-disabled` and is left out of native form submission. `Combobox` and `TagInput` also accept `name` and submit their selected value(s) through hidden inputs, like `Select`; a multiple `Combobox` or a `TagInput` submits one entry per value.

- **CSV export** (#125): `toCsv(rows, columns, options)` serialises rows to RFC 4180 CSV (`columns` are `{ header, value }`). It quotes fields that contain the separator, quotes or line breaks, and neutralises spreadsheet formula injection: text starting with `=`, `+`, `-`, `@`, a tab or CR is prefixed with a single quote, while real numbers (including negative amounts) are written unchanged. Options: `delimiter` (use `";"` where the comma is the decimal separator), `newline`, `bom`, `header` and `escapeFormulas`. `downloadCsv(filename, csv)` saves the file in the browser with a UTF-8 BOM so Excel reads accents, and returns `false` without a DOM (SSR).
- **Form values and pending tags** (#127, #130): leaving a `TagInput` (blur, which also happens before a submit button click) commits the text typed but not confirmed with Enter, using the same duplicate, `max` and `validate` rules, so it is not lost on submit. With `name`, `NumberInput` submits the raw number with a dot decimal separator (e.g. `1234.5`, empty when blank) through a hidden input, not the locale-formatted text; disabled fields are not submitted, read-only ones are.
- **Sorting and range selection in tables** (#128, #129): `Table` and `DataGrid` sort text with numeric collation in the active locale (`9` < `10` < `100`, accents and case ignored) instead of plain text order. In `Table`, a Shift-click range selects the rows between the anchor and the target as they are displayed after sorting.
- **FileUpload previews** (#126): image preview object URLs are revoked when the upload unmounts, so long-lived pages do not keep the image data in memory.
