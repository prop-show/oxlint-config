# @prop-show/oxlint-config

[简体中文](./README.md) | English

A personal shareable Oxlint + Oxfmt configuration packaged as an npm package for direct reuse across projects.

Includes four layered lint presets:

| Preset       | Includes                                                    |
| ------------ | ----------------------------------------------------------- |
| `base`       | General rules (`correctness`/`suspicious`/`perf` + presets) |
| `typescript` | `base` + TypeScript rules                                   |
| `react`      | `typescript` + `react` / `jsx-a11y` plugins                 |
| `vue`        | `typescript` + `vue` plugin                                 |

Plus a language-agnostic `fmt` preset (Oxfmt formatting configuration).

All exports are plain configuration objects (type-checked against `vite-plus/lint` and `vite-plus/fmt` at build time, with `.d.ts` declarations included) and have zero runtime dependencies.

## Installation

```bash
# Vite+ project (built-in lint / fmt / tsgolint)
vp add -D @prop-show/oxlint-config
# Or with pnpm
pnpm add -D vite-plus @prop-show/oxlint-config

# Standalone oxlint / oxfmt project
pnpm add -D oxlint oxfmt @prop-show/oxlint-config
```

Three entry points are available:

- `@prop-show/oxlint-config`: root entry exporting all lint presets and `fmt`
- `@prop-show/oxlint-config/lint`: exports `base`, `typescript`, `react`, and `vue`
- `@prop-show/oxlint-config/fmt`: exports `fmt`

## Using with Vite+

Configure the `lint` and `fmt` blocks directly in your root `vite.config.ts`. The Vite+ `lint` block does not accept `extends`, so pass a single preset directly (each preset already merges its parent layers).

### Basic Usage

```ts
// vite.config.ts
import { fmt, vue } from "@prop-show/oxlint-config";
import { defineConfig } from "vite-plus";

export default defineConfig({
  lint: vue,
  fmt,
});
```

### Type-Aware Linting & Type Checking (Recommended)

Vite+ ships with `tsgolint` built in, so you do not need to install `oxlint-tsgolint` separately. Enable `typeAware` and `typeCheck` in `lint.options` so `vp check` runs formatting, linting, and type checking in a single command:

```ts
// vite.config.ts
import { fmt, typescript } from "@prop-show/oxlint-config";
import { defineConfig } from "vite-plus";

export default defineConfig({
  lint: {
    ...typescript,
    options: {
      ...typescript.options,
      typeAware: true,
      typeCheck: true,
    },
  },
  fmt,
});
```

### Customizing Rules, Formatting & Staged Hooks

Since every export is a plain object, spread and override fields as needed. You can also pair it with Vite+'s `staged` hook to auto-fix files on commit:

```ts
// vite.config.ts
import { fmt, react } from "@prop-show/oxlint-config";
import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  lint: {
    ...react,
    options: {
      ...react.options,
      typeAware: true,
      typeCheck: true,
    },
    rules: {
      ...react.rules,
      "no-console": "off",
    },
  },
  fmt: {
    ...fmt,
    printWidth: 120,
  },
});
```

### Common Commands

```bash
vp check        # Run format check, lint, and type-check (when typeCheck is enabled)
vp check --fix  # Format files and apply lint autofixes
vp lint         # Run lint only
vp fmt          # Run formatter only
```

## Using with Standalone Oxlint / Oxfmt

### Lint (`oxlint.config.ts`)

```ts
import { vue } from "@prop-show/oxlint-config/lint";
import { defineConfig } from "oxlint";

export default defineConfig({ extends: [vue] });
```

Overriding rules:

```ts
import { vue } from "@prop-show/oxlint-config/lint";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [{ ...vue, rules: { ...vue.rules, "no-console": "off" } }],
});
```

TypeScript config files require Node.js (an experimental `oxlint` feature), and `oxlint` must be resolvable from the project.

### Format (`oxfmt.config.ts`)

```ts
import { fmt } from "@prop-show/oxlint-config/fmt";
import { defineConfig } from "oxfmt";

export default defineConfig(fmt);
```

Overriding options:

```ts
import { fmt } from "@prop-show/oxlint-config/fmt";
import { defineConfig } from "oxfmt";

export default defineConfig({
  ...fmt,
  printWidth: 120,
});
```

## Notes

- `typeAware` is disabled by default in presets:
  - In Vite+, enable `options: { typeAware: true, typeCheck: true }` directly (`tsgolint` is bundled).
  - In standalone Oxlint projects, install `oxlint-tsgolint` first and then enable `options: { typeAware: true }`.
- `.oxlintrc.json`'s `extends` only resolves file paths rather than package names. Use `vite.config.ts` (Vite+) or `oxlint.config.ts` instead.
- `.oxfmtrc.json` does not support an `extends` field, so this package cannot be referenced from plain JSON. Use `vite.config.ts` (Vite+) or `oxfmt.config.ts`.
- Source structure: lint rules live in `src/lint/`, format config in `src/fmt/index.ts`, and shared ignore patterns in `src/core/ignore-patterns.ts`.

## Development

```bash
vp install
vp check
vp test
vp pack        # Outputs to dist/
```

## License

MIT
