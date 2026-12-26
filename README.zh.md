<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/maestro-mark-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/maestro-mark-light.svg" />
  <img src="docs/assets/maestro-mark-light.svg" alt="Maestro" width="96" height="96" />
</picture>

# Maestro

### Morse Technologies 打造的动效丰富、无障碍的 React UI 组件库。

**令牌。原子。分子。有机体。**  
面向清晰、键盘优先、动效克制的现代 Web 界面。

[快速开始](#快速开始) | [界面预览](#界面预览) | [入口导出](#入口导出) | [主题定制](#主题定制) | [本地开发](#本地开发)

**阅读语言：** [English](README.md) | [Español](README.es.md) | [中文](README.zh.md)

[![CI](https://github.com/suarezsp/maestro/actions/workflows/ci.yml/badge.svg)](https://github.com/suarezsp/maestro/actions/workflows/ci.yml)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![pnpm](https://img.shields.io/badge/pnpm-11-F69220?style=for-the-badge&logo=pnpm&logoColor=white)](https://pnpm.io)
[![组件](https://img.shields.io/badge/组件-91-0f0f0f?style=for-the-badge)](docs/COMPONENTS.md)
[![协议](https://img.shields.io/badge/协议-MIT-555555?style=for-the-badge)](LICENSE)

**MIT** | React 19 | TypeScript | 91 个组件 | 447 个 CSS 令牌 | 无需 Theme Provider

</div>

---

> **Maestro** 是由 [Morse Technologies](https://morsetechnologies.es) 开源的 React UI 组件库。项目遵循原子设计（Atomic Design），提供 **91 个支持动效与无障碍访问的组件**（34 个原子、31 个分子、26 个有机体）、**447 个 W3C DTCG 设计令牌**、内置 i18n/intl 格式化工具、表单校验以及 GSAP 动效体系，并通过清晰的子路径导出与严格的质量门禁保障可靠性。

---

## 界面预览

以下截图均由 Playwright Chromium 以 2× HiDPI 直接从 Maestro 官方 Showcase 实时渲染截取。

### 原子组件与实时控制栏（浅色 / 深色）

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/preview-atoms-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/preview-atoms-light.png" />
  <img src="docs/assets/preview-atoms-light.png" alt="Maestro Button 与 IconButton 变体及主题、RTL、密度和动效切换栏" width="840" />
</picture>
<br /><sub>Button 与 IconButton 的变体、语义色、尺寸、异步变形与长按确认交互，以及主题、RTL、密度和动效切换控件。自动适配 GitHub 浅色/深色模式。</sub>
</div>

### 应用外壳（Topbar、Sidebar 与 Cards）

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/preview-shell-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/preview-shell-light.png" />
  <img src="docs/assets/preview-shell-light.png" alt="Maestro 应用外壳：文件夹式 Topbar、可折叠 Sidebar 与 Cards" width="840" />
</picture>
<br /><sub>文件夹页签式 Topbar、支持状态记忆的可折叠 Sidebar、账户菜单与摘要 Cards。</sub>
</div>

### DataGrid 与 Chart

<div align="center">
<img src="docs/assets/preview-datagrid-light.png" alt="Maestro DataGrid（200 行、列筛选与列选择器，浅色模式）" width="840" />
<br /><sub><code>DataGrid</code> — 虚拟滚动、按列筛选、固定列与等宽数字对齐（浅色模式）。</sub><br /><br />
<img src="docs/assets/preview-chart-dark.png" alt="Maestro 原生 SVG 柱状图（模式切换与无障碍数据表格视图，深色模式）" width="840" />
<br /><sub><code>Chart</code> — 原生 SVG 柱状图、折线图、面积图与环形图，内置可切换的无障碍数据表格视图（深色模式）。</sub>
</div>

---

## 核心内容

| 层级                    | 数量     | 代表能力                                                                                                                                                                                                                          |
| ----------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **原子（Atoms）**       | 34       | `Button`、`IconButton`、`Input`、`PasswordInput`、`NumberInput`、`Select`、`Checkbox`、`Radio`、`Switch`、`Slider`、`Badge`、`Chip`、`Avatar`、`Tooltip`、`CopyButton`、`SkipLink`、`Surface`、`Text` 及动效原语                  |
| **分子（Molecules）**   | 31       | `Field`、`Tabs`、`SegmentedControl`、`Toast`、`Menu`、`Popover`、`Card`、`Accordion`、`Pagination`、`DatePicker`、`FileUpload`、`OtpInput`、`Combobox`、`TagInput`、`Alert`、`Stepper`、`PageHeader`、`DescriptionList`           |
| **有机体（Organisms）** | 26       | `Dialog`、`Sheet`、`Topbar`、`Sidebar`、`AppShell`、`CommandPalette`、`DataGrid`、`Table`、`Chart`、`Timeline`、`Calendar`、`TreeView`、`Form`、`NotificationCenter`、`SettingsPage`、`EmptyState`、`StateBoundary`、`DangerZone` |
| **设计令牌**            | 447      | 12 阶 `light-dark()` 色板、语义表面与文字色、密度间距、字号与圆角，同步导出 CSS、TypeScript（`MAESTRO_TOKENS`）与 W3C DTCG JSON                                                                                                   |
| **工具与 Hooks**        | 8 个入口 | SSR 安全的 Hooks（`useControllableState`、`useMediaQuery`、`useDebouncedValue`、`useClipboard`、`useUnsavedChanges`、`useVirtualList`）、i18n（`en` / `es`）、`Amount` / `CompactNumber`、同步/异步表单校验（含西班牙财税校验器） |

---

## 快速开始

### 1. 环境要求

- **React 19**（`react@^19.0.0`、`react-dom@^19.0.0`）
- **Node.js** `^22.22.2` 或 `>=24.15.0`（仓库通过 `.nvmrc`、`.node-version` 与 `devEngines.runtime` 固定为 `24.15.0`）
- **pnpm** `11.22.0`（推荐通过 Corepack 管理）

### 2. 安装

```sh
pnpm add @morse/maestro react react-dom
```

### 3. 使用

在应用入口引入一次编译后的样式表，然后按需导入组件：

```tsx
import { Button } from '@morse/maestro';
import '@morse/maestro/styles.css';

export function SaveAction() {
  return <Button>保存更改</Button>;
}
```

> **说明：** Maestro 是 `@morse` 命名空间下的 MIT 开源公共包。组件是依赖 Hooks 与浏览器 API 实现交互的客户端组件，但对 SSR 与水合（hydration）是安全的：每个组件都通过 `src/test/ssr.audit.test.tsx` 中的 `renderToString` 审计，该测试会随 `pnpm test` 一并运行。

---

## 入口导出

Maestro 在 `package.json` 中声明了 `"sideEffects": ["**/*.css"]`，并提供精细的子路径导出以支持 Tree-Shaking：

| 导入路径                    | 导出规模              | 说明                                                                 |
| --------------------------- | --------------------- | -------------------------------------------------------------------- |
| `@morse/maestro`            | 189 个值 · 233 个类型 | 完整聚合导出（组件、Hooks、Provider 与工具函数）                     |
| `@morse/maestro/atoms`      | 39 个值 · 51 个类型   | 原子级基础控件与原语                                                 |
| `@morse/maestro/molecules`  | 48 个值 · 72 个类型   | 组合表单、浮层与导航分子组件                                         |
| `@morse/maestro/organisms`  | 34 个值 · 61 个类型   | 复杂应用区块（`AppShell`、`DataGrid`、`Chart`、`CommandPalette` 等） |
| `@morse/maestro/provider`   | 4 个值 · 7 个类型     | `MaestroProvider` 与 `PortalProvider`                                |
| `@morse/maestro/i18n`       | 6 个值 · 6 个类型     | `LocaleProvider`、`useLocale` 与内置 `en` / `es` 文案包              |
| `@morse/maestro/intl`       | 14 个值 · 7 个类型    | `Amount`、`CompactNumber`、`useIntl` 与小数格式化工具                |
| `@morse/maestro/validation` | 14 个值 · 10 个类型   | `useForm`、`useField`、基础及财税校验器                              |
| `@morse/maestro/styles.css` | CSS                   | 完整令牌层与组件样式（已降级处理 `light-dark()`）                    |

---

## 主题定制

所有组件均仅通过 CSS 自定义属性进行样式定义（由自动化测试强制约束），无需包裹 Theme Provider：

```html
<html data-theme="light">
  <!-- 嵌套主题会在局部作用域重新计算所有颜色令牌 -->
  <section data-theme="dark">...</section>
</html>
```

- **浅色与深色模式**：通过 `data-theme="light"` / `data-theme="dark"` 切换（编译产物已降级 `light-dark()`，支持主题嵌套）。
- **密度与无障碍适配**：支持 `compact` / `comfortable` / `spacious` 三档密度、**RTL**、**减弱动效**、**高对比度**（`prefers-contrast: more`）与**强制颜色模式**（`forced-colors: active`）。
- **447 个公共令牌**：完整文档见 [`docs/TOKENS.md`](docs/TOKENS.md)，机器可读定义见 `src/styles/tokens.dtcg.json`。

---

## 质量与指标

| 指标                               | 数值                                   | 说明                                                                                    |
| ---------------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------- |
| **JS 产物**（`dist/maestro.js`）   | `13.81 kB` 原始 · **`5.33 kB` gzip**   | 预算 `<= 85 kB` gzip（`pnpm check:bundle`）                                             |
| **CSS 产物**（`dist/maestro.css`） | `211.08 kB` 原始 · **`33.52 kB` gzip** | 预算 `<= 40 kB` gzip（`pnpm check:bundle`）                                             |
| **单元与无障碍测试**               | **158** 个测试文件                     | Vitest、Testing Library、`vitest-axe`                                                   |
| **Storybook 文档**                 | **94** 个 Story 文件                   | Storybook 11，集成 a11y、主题、密度、RTL 与动效工具栏                                   |
| **Playwright 端到端测试**          | **12** 个 Spec 文件                    | Chromium、WebKit、Firefox 及减弱动效 Chromium                                           |
| **CI 矩阵**                        | Node `22.22.2` 与 `24`                 | `lint`、`format:check`、`check:commit`、`typecheck`、`test`、`build`、`build:storybook` |

兼容性与屏幕阅读器审计详情见 [`docs/BROWSER_SUPPORT.md`](docs/BROWSER_SUPPORT.md) 与 [`docs/SCREEN_READER_AUDIT.md`](docs/SCREEN_READER_AUDIT.md)。

---

## 本地开发

`pnpm` 会根据 `devEngines.runtime` 自动在 Node **24.15.0** 上运行项目脚本。

```sh
pnpm install              # 安装依赖
pnpm dev                  # 启动交互式 Showcase
pnpm storybook            # 启动 Storybook（http://localhost:6006）
pnpm build                # 构建组件库（dist/）与 Showcase（showcase-dist/）
pnpm build:storybook      # 构建静态 Storybook
```

### 校验与检查

```sh
pnpm lint                 # ESLint（含 jsx-a11y）
pnpm format:check         # Prettier 格式检查
pnpm typecheck            # TypeScript 类型检查
pnpm test                 # Vitest 单元与无障碍测试
pnpm check:bundle         # 校验 gzip 体积预算与 sideEffects
pnpm check:exports        # 校验包导出配置
pnpm tokens:check         # 校验 CSS 令牌与生成文件一致
pnpm api:check            # 校验公共 API 快照
pnpm pack:check           # 构建并执行 pnpm pack --dry-run
pnpm smoke:install        # 对打包后的 tarball 进行安装冒烟测试
```

### 浏览器测试（Playwright）

```sh
pnpm exec playwright install chromium webkit firefox
pnpm test:e2e
pnpm exec playwright test --project=chromium
```

测试失败时会自动保留 trace。CI 环境中请使用 `pnpm exec playwright install --with-deps` 安装浏览器依赖。

---

## 目录结构

```text
src/
  components/
    01-atoms/        34 个原子控件与动效原语
    02-molecules/    31 个组合控件、浮层与反馈组件
    03-organisms/    26 个复杂组件（AppShell、DataGrid、Chart、Form 等）
  hooks/             SSR 安全的公共 React Hooks
  i18n/              LocaleProvider 与内置 en / es 文案包
  intl/              Amount、CompactNumber 与本地化格式化工具
  motion/            GSAP 动效体系与减弱动效适配
  provider/          MaestroProvider 与 PortalProvider
  showcase/          用于 E2E 与截图的交互式 Showcase
  styles/            CSS 令牌、色板、密度、打印与 DTCG 定义
  validation/        useForm、useField 与基础/财税校验器
docs/                组件文档、令牌说明、审计报告、发布指南与品牌资源
e2e/                 Playwright 跨浏览器测试用例
scripts/             体积、导出、令牌、API 快照与提交信息检查脚本
```

### 文档导航

- [`docs/COMPONENTS.md`](docs/COMPONENTS.md) — 完整组件目录
- [`docs/TOKENS.md`](docs/TOKENS.md) — 设计令牌与主题机制
- [`docs/HOOKS.md`](docs/HOOKS.md) — 公共 Hooks API
- [`docs/DATAGRID.md`](docs/DATAGRID.md) 与 [`docs/CHART.md`](docs/CHART.md) — 复杂有机体组件指南
- [`docs/BROWSER_SUPPORT.md`](docs/BROWSER_SUPPORT.md) 与 [`docs/SCREEN_READER_AUDIT.md`](docs/SCREEN_READER_AUDIT.md) — 浏览器支持与无障碍审计
- [`docs/PUBLISHING.md`](docs/PUBLISHING.md) 与 [`docs/VERSIONING.md`](docs/VERSIONING.md) — 发布与版本策略
- [`CHANGELOG.md`](CHANGELOG.md) 与 [`CONTRIBUTING.md`](CONTRIBUTING.md) — 更新日志与贡献指南

---

## 品牌资源

矢量标志位于 [`docs/assets/`](docs/assets/)（不会打入 npm 发布包）：

- **横向标志组合：** `logo-light.svg` · `logo-dark.svg`（`278×64`）
- **1:1 方形图标：** `maestro-mark-light.svg` · `maestro-mark-dark.svg`（`256×256`，透明背景）

---

## 参与贡献与协议

欢迎提交贡献，详见 [`CONTRIBUTING.md`](CONTRIBUTING.md)。提交标题需遵循 `type,scope: 摘要` 格式（由 `pnpm check:commit` 校验）。

**MIT** — Copyright © 2026 Morse Technologies。详见 [`LICENSE`](LICENSE) 与 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)。

---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/maestro-mark-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/maestro-mark-light.svg" />
  <img src="docs/assets/maestro-mark-light.svg" alt="Maestro 图标" width="28" height="28" />
</picture>

**Maestro** · [Morse Technologies](https://morsetechnologies.es) | React 19 | TypeScript | MIT

</div>
