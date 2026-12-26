<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/maestro-mark-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/maestro-mark-light.svg" />
  <img src="docs/assets/maestro-mark-light.svg" alt="Maestro" width="96" height="96" />
</picture>

# Maestro

### Librería de UI en React animada y accesible de Morse Technologies.

**Tokens. Átomos. Moléculas. Organismos.**  
Pensada para interfaces nítidas, operables por teclado y con animaciones que respetan a tus usuarios.

[Inicio rápido](#inicio-rápido) | [Vista previa](#vista-previa) | [Puntos de entrada](#puntos-de-entrada) | [Temas](#temas) | [Desarrollo](#desarrollo)

**Leer en:** [English](README.md) | [Español](README.es.md) | [中文](README.zh.md)

[![CI](https://github.com/suarezsp/maestro/actions/workflows/ci.yml/badge.svg)](https://github.com/suarezsp/maestro/actions/workflows/ci.yml)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![pnpm](https://img.shields.io/badge/pnpm-11-F69220?style=for-the-badge&logo=pnpm&logoColor=white)](https://pnpm.io)
[![Componentes](https://img.shields.io/badge/Componentes-91-0f0f0f?style=for-the-badge)](docs/COMPONENTS.md)
[![Licencia](https://img.shields.io/badge/Licencia-MIT-555555?style=for-the-badge)](LICENSE)

**MIT** | React 19 | TypeScript | 91 componentes | 447 tokens CSS | Sin theme provider obligatorio

</div>

---

> **Maestro** es la librería de componentes React de código abierto de [Morse Technologies](https://morsetechnologies.es). Reúne **91 componentes animados y accesibles** organizados bajo Atomic Design (34 átomos, 31 moléculas, 26 organismos), **447 tokens de diseño W3C DTCG**, internacionalización y formateadores integrados, validación de formularios y movimiento con GSAP — todo con exportaciones por subruta y controles de calidad estrictos.

---

## Vista previa

Todas las capturas siguientes están generadas directamente desde el showcase real de Maestro a 2× HiDPI con Playwright Chromium.

### Átomos y controles en vivo (claro y oscuro)

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/preview-atoms-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/preview-atoms-light.png" />
  <img src="docs/assets/preview-atoms-light.png" alt="Variantes de Button e IconButton de Maestro con controles de tema, RTL, densidad y movimiento" width="840" />
</picture>
<br /><sub>Variantes, tonos, tamaños, morph asíncrono y confirmación mantenida de Button e IconButton junto con los selectores de tema, RTL, densidad y movimiento. Se adapta automáticamente al tema claro u oscuro de GitHub.</sub>
</div>

### Estructura de aplicación (Topbar, Sidebar y Cards)

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/preview-shell-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/preview-shell-light.png" />
  <img src="docs/assets/preview-shell-light.png" alt="App shell de Maestro con Topbar de pestañas tipo carpeta, Sidebar plegable y Cards" width="840" />
</picture>
<br /><sub>Topbar con pestañas tipo carpeta, Sidebar plegable con estado de raíl persistente, menú de cuenta y Cards de resumen.</sub>
</div>

### DataGrid y Chart

<div align="center">
<img src="docs/assets/preview-datagrid-light.png" alt="DataGrid de Maestro con 200 filas, filtros por columna y selector de columnas en modo claro" width="840" />
<br /><sub><code>DataGrid</code> — virtualización, filtros por columna, columnas fijadas y cifras tabulares (modo claro).</sub><br /><br />
<img src="docs/assets/preview-chart-dark.png" alt="Chart SVG propio de Maestro con selector de modo y vista de tabla accesible en modo oscuro" width="840" />
<br /><sub><code>Chart</code> — gráficos SVG propios de barras, línea, área y donut con vista de tabla accesible integrada (modo oscuro).</sub>
</div>

---

## Qué incluye

| Capa                   | Cantidad   | Destacados                                                                                                                                                                                                                                                 |
| ---------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Átomos**             | 34         | `Button`, `IconButton`, `Input`, `PasswordInput`, `NumberInput`, `Select`, `Checkbox`, `Radio`, `Switch`, `Slider`, `Badge`, `Chip`, `Avatar`, `Tooltip`, `CopyButton`, `SkipLink`, `Surface`, `Text`, primitivas de movimiento                            |
| **Moléculas**          | 31         | `Field`, `Tabs`, `SegmentedControl`, `Toast`, `Menu`, `Popover`, `Card`, `Accordion`, `Pagination`, `DatePicker`, `FileUpload`, `OtpInput`, `Combobox`, `TagInput`, `Alert`, `Stepper`, `PageHeader`, `DescriptionList`                                    |
| **Organismos**         | 26         | `Dialog`, `Sheet`, `Topbar`, `Sidebar`, `AppShell`, `CommandPalette`, `DataGrid`, `Table`, `Chart`, `Timeline`, `Calendar`, `TreeView`, `Form`, `NotificationCenter`, `SettingsPage`, `EmptyState`, `StateBoundary`, `DangerZone`                          |
| **Tokens de diseño**   | 447        | Escalas de color de 12 pasos con `light-dark()`, superficies e ink semánticos, espaciado por densidad, tipografía y radios en CSS, TypeScript (`MAESTRO_TOKENS`) y JSON W3C DTCG                                                                           |
| **Utilidades y hooks** | 8 entradas | Hooks seguros para SSR (`useControllableState`, `useMediaQuery`, `useDebouncedValue`, `useClipboard`, `useUnsavedChanges`, `useVirtualList`), i18n (`en` / `es`), `Amount` / `CompactNumber`, validación síncrona y asíncrona (incl. validadores fiscales) |

---

## Inicio rápido

### 1. Requisitos

- **React 19** (`react@^19.0.0`, `react-dom@^19.0.0`)
- **Node.js** `^22.22.2` o `>=24.15.0` (el repositorio fija `24.15.0` en `.nvmrc`, `.node-version` y `devEngines.runtime`)
- **pnpm** `11.22.0` (recomendado con Corepack)

### 2. Instalación

```sh
pnpm add @morse/maestro react react-dom
```

### 3. Uso

Importa los componentes que necesites y la hoja de estilos compilada una sola vez en la raíz de tu aplicación:

```tsx
import { Button } from '@morse/maestro';
import '@morse/maestro/styles.css';

export function SaveAction() {
  return <Button>Guardar cambios</Button>;
}
```

> **Nota:** Maestro es un paquete público con licencia MIT bajo el scope `@morse`. Los componentes son componentes de cliente que usan hooks y APIs del navegador para la interactividad, pero son seguros para SSR e hidratación: cada componente está auditado con `renderToString` en `src/test/ssr.audit.test.tsx`, que se ejecuta como parte de `pnpm test`.

---

## Puntos de entrada

Maestro declara `"sideEffects": ["**/*.css"]` y expone subrutas específicas para facilitar el tree-shaking:

| Ruta de importación         | Exportaciones           | Descripción                                                                               |
| --------------------------- | ----------------------- | ----------------------------------------------------------------------------------------- |
| `@morse/maestro`            | 189 valores · 233 tipos | Exportación completa de componentes, hooks, provider y utilidades                         |
| `@morse/maestro/atoms`      | 39 valores · 51 tipos   | Primitivas y controles atómicos                                                           |
| `@morse/maestro/molecules`  | 48 valores · 72 tipos   | Moléculas compuestas de formulario, overlays y navegación                                 |
| `@morse/maestro/organisms`  | 34 valores · 61 tipos   | Bloques de aplicación complejos (`AppShell`, `DataGrid`, `Chart`, `CommandPalette`, etc.) |
| `@morse/maestro/provider`   | 4 valores · 7 tipos     | `MaestroProvider` y `PortalProvider`                                                      |
| `@morse/maestro/i18n`       | 6 valores · 6 tipos     | `LocaleProvider`, `useLocale` y catálogos integrados `en` / `es`                          |
| `@morse/maestro/intl`       | 14 valores · 7 tipos    | `Amount`, `CompactNumber`, `useIntl` y formateadores decimales                            |
| `@morse/maestro/validation` | 14 valores · 10 tipos   | `useForm`, `useField`, validadores base y validadores fiscales                            |
| `@morse/maestro/styles.css` | CSS                     | Capa completa de tokens y estilos compilados con `light-dark()` resuelto                  |

---

## Temas

Todos los componentes se estilizan exclusivamente mediante custom properties de CSS (verificado por tests automáticos). No hace falta ningún theme provider:

```html
<html data-theme="light">
  <!-- Los temas anidados recalculan todos los tokens de color localmente -->
  <section data-theme="dark">...</section>
</html>
```

- **Modo claro y oscuro** con `data-theme="light"` / `data-theme="dark"` (la hoja compilada transforma `light-dark()` para que los temas anidados funcionen con precisión).
- **Densidad ajustable** (`compact`, `comfortable`, `spacious`), **RTL**, **movimiento reducido**, **alto contraste** (`prefers-contrast: more`) y **colores forzados** (`forced-colors: active`).
- **447 tokens públicos** documentados en [`docs/TOKENS.md`](docs/TOKENS.md) y exportados en `src/styles/tokens.dtcg.json`.

---

## Calidad y métricas

| Métrica                                   | Valor                                           | Notas                                                                                   |
| ----------------------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------- |
| **JS de la librería** (`dist/maestro.js`) | `13.81 kB` sin comprimir · **`5.33 kB` gzip**   | Presupuesto `<= 85 kB` gzip (`pnpm check:bundle`)                                       |
| **Hoja de estilos** (`dist/maestro.css`)  | `211.08 kB` sin comprimir · **`33.52 kB` gzip** | Presupuesto `<= 40 kB` gzip (`pnpm check:bundle`)                                       |
| **Tests unitarios y a11y**                | **158** archivos de test                        | Vitest, Testing Library, `vitest-axe`                                                   |
| **Historias en Storybook**                | **94** archivos de historias                    | Storybook 11 con toolbars de a11y, tema, densidad, RTL y movimiento                     |
| **Tests E2E Playwright**                  | **12** archivos spec                            | Chromium, WebKit, Firefox y Chromium con movimiento reducido                            |
| **Matriz de CI**                          | Node `22.22.2` y `24`                           | `lint`, `format:check`, `check:commit`, `typecheck`, `test`, `build`, `build:storybook` |

Consulta [`docs/BROWSER_SUPPORT.md`](docs/BROWSER_SUPPORT.md) y [`docs/SCREEN_READER_AUDIT.md`](docs/SCREEN_READER_AUDIT.md) para ver el detalle de compatibilidad y accesibilidad.

---

## Desarrollo

`pnpm` ejecuta automáticamente los scripts del repositorio con Node **24.15.0** (`devEngines.runtime`).

```sh
pnpm install              # instalar dependencias
pnpm dev                  # abrir el showcase interactivo
pnpm storybook            # lanzar Storybook en http://localhost:6006
pnpm build                # compilar librería (dist/) y showcase (showcase-dist/)
pnpm build:storybook      # compilar Storybook estático
```

### Verificación y comprobaciones

```sh
pnpm lint                 # ESLint (incl. jsx-a11y)
pnpm format:check         # comprobar formato con Prettier
pnpm typecheck            # verificación de tipos con TypeScript
pnpm test                 # tests unitarios y de accesibilidad con Vitest
pnpm check:bundle         # validar presupuestos gzip y sideEffects
pnpm check:exports        # verificar exportaciones del paquete
pnpm tokens:check         # asegurar sincronía entre tokens CSS y generados
pnpm api:check            # verificar snapshot de la API pública
pnpm pack:check           # compilar y ejecutar pnpm pack --dry-run
pnpm smoke:install        # prueba de humo instalando el tarball generado
```

### Tests de navegador (Playwright)

```sh
pnpm exec playwright install chromium webkit firefox
pnpm test:e2e
pnpm exec playwright test --project=chromium
```

Los traces se conservan cuando falla un test. En CI, instala los navegadores con `pnpm exec playwright install --with-deps`.

---

## Estructura del proyecto

```text
src/
  components/
    01-atoms/        34 controles atómicos y primitivas de movimiento
    02-molecules/    31 controles compuestos, overlays y feedback
    03-organisms/    26 bloques complejos (AppShell, DataGrid, Chart, Form, etc.)
  hooks/             Hooks públicos seguros para SSR
  i18n/              LocaleProvider y catálogos integrados en / es
  intl/              Amount, CompactNumber y formateadores por idioma
  motion/            Sistema de movimiento GSAP y soporte de movimiento reducido
  provider/          MaestroProvider y PortalProvider
  showcase/          Showcase interactivo usado en E2E y capturas
  styles/            Tokens CSS, paleta, densidad, impresión y salida DTCG
  validation/        useForm, useField, validadores base y fiscales
docs/                Guías de componentes, tokens, auditorías, releases y assets
e2e/                 Especificaciones Playwright multinavegador
scripts/             Checks de bundle, exports, tokens, API y mensajes de commit
```

### Documentación

- [`docs/COMPONENTS.md`](docs/COMPONENTS.md) — catálogo completo de componentes
- [`docs/TOKENS.md`](docs/TOKENS.md) — tokens de diseño y tematización
- [`docs/HOOKS.md`](docs/HOOKS.md) — API pública de hooks
- [`docs/DATAGRID.md`](docs/DATAGRID.md) y [`docs/CHART.md`](docs/CHART.md) — guías de organismos complejos
- [`docs/BROWSER_SUPPORT.md`](docs/BROWSER_SUPPORT.md) y [`docs/SCREEN_READER_AUDIT.md`](docs/SCREEN_READER_AUDIT.md) — soporte de navegadores y accesibilidad
- [`docs/PUBLISHING.md`](docs/PUBLISHING.md) y [`docs/VERSIONING.md`](docs/VERSIONING.md) — publicación y versionado
- [`CHANGELOG.md`](CHANGELOG.md) y [`CONTRIBUTING.md`](CONTRIBUTING.md) — historial y guía de contribución

---

## Recursos de marca

Los activos vectoriales están en [`docs/assets/`](docs/assets/) (excluidos del tarball de npm):

- **Logotipo horizontal:** `logo-light.svg` · `logo-dark.svg` (`278×64`)
- **Marca cuadrada 1:1:** `maestro-mark-light.svg` · `maestro-mark-dark.svg` (`256×256`, fondo transparente)

---

## Contribuir y licencia

Las contribuciones son bienvenidas — consulta [`CONTRIBUTING.md`](CONTRIBUTING.md). Los commits siguen el formato `type,scope: resumen` (validado con `pnpm check:commit`).

**MIT** — Copyright © 2026 Morse Technologies. Ver [`LICENSE`](LICENSE) y [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/maestro-mark-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/maestro-mark-light.svg" />
  <img src="docs/assets/maestro-mark-light.svg" alt="Marca Maestro" width="28" height="28" />
</picture>

**Maestro** por [Morse Technologies](https://morsetechnologies.es) | React 19 | TypeScript | MIT

</div>
