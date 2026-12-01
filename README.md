# @prop-show/oxlint-config

简体中文 | [English](./README.en.md)

个人的 Oxlint + Oxfmt 共享配置，打包为 npm 包，其他项目直接引入即可。

内置四套逐层叠加的 lint preset：

| preset       | 内容                                               |
| ------------ | -------------------------------------------------- |
| `base`       | 通用规则（correctness/suspicious/perf + 常用规则） |
| `typescript` | `base` + TypeScript 规则                           |
| `react`      | `typescript` + `react` / `jsx-a11y` 插件           |
| `vue`        | `typescript` + `vue` 插件                          |

外加一份与语言无关的 `fmt`（Oxfmt 格式化配置）。

导出的都是普通配置对象（构建期使用 `vite-plus/lint`、`vite-plus/fmt` 的类型校验，产物 `.d.ts` 自带类型），没有任何运行时依赖。

## 安装

```bash
# Vite+ 项目（内置 lint / fmt / tsgolint）
vp add -D @prop-show/oxlint-config
# 或使用 pnpm
pnpm add -D vite-plus @prop-show/oxlint-config

# 独立 oxlint / oxfmt 项目
pnpm add -D oxlint oxfmt @prop-show/oxlint-config
```

提供三个入口按需引入：

- `@prop-show/oxlint-config`：根入口，同时导出四套 lint preset 与 `fmt`
- `@prop-show/oxlint-config/lint`：仅导出 `base` / `typescript` / `react` / `vue`
- `@prop-show/oxlint-config/fmt`：仅导出 `fmt`

## 在 Vite+ 中使用

在项目根目录的 `vite.config.ts` 中直接配置 `lint` 和 `fmt` 块即可。Vite+ 的 `lint` 块不接受 `extends`，直接传入一个 preset 即可（每个 preset 内部已经合并好前置层）。

### 基础用法

```ts
// vite.config.ts
import { fmt, vue } from "@prop-show/oxlint-config";
import { defineConfig } from "vite-plus";

export default defineConfig({
  lint: vue,
  fmt,
});
```

### 开启类型感知 Lint 与类型检查（推荐）

Vite+ 内置了 `tsgolint`，无需额外安装 `oxlint-tsgolint`，直接在 `lint.options` 中开启 `typeAware` 与 `typeCheck` 即可让 `vp check` 一次完成格式化、lint 与类型检查：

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

### 自定义规则、格式化与暂存区检查

所有导出均为普通对象，直接展开覆盖即可；也可以搭配 Vite+ 的 `staged` 钩子自动修复：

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

### 常用命令

```bash
vp check        # 统一执行格式化检查、lint 与类型检查（开启 typeCheck 时）
vp check --fix  # 自动格式化并修复 lint 问题
vp lint         # 仅运行 lint
vp fmt          # 仅运行格式化
```

## 在独立 Oxlint / Oxfmt 中使用

### Lint（`oxlint.config.ts`）

```ts
import { vue } from "@prop-show/oxlint-config/lint";
import { defineConfig } from "oxlint";

export default defineConfig({ extends: [vue] });
```

覆盖规则：

```ts
import { vue } from "@prop-show/oxlint-config/lint";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [{ ...vue, rules: { ...vue.rules, "no-console": "off" } }],
});
```

TS 配置文件需要 Node 运行（`oxlint` 的实验特性），且项目里必须能解析到 `oxlint`。

### Format（`oxfmt.config.ts`）

```ts
import { fmt } from "@prop-show/oxlint-config/fmt";
import { defineConfig } from "oxfmt";

export default defineConfig(fmt);
```

覆盖配置：

```ts
import { fmt } from "@prop-show/oxlint-config/fmt";
import { defineConfig } from "oxfmt";

export default defineConfig({
  ...fmt,
  printWidth: 120,
});
```

## 注意

- 预设默认没有开启 `typeAware`：
  - 在 Vite+ 中可直接配置 `options: { typeAware: true, typeCheck: true }`（内置 `tsgolint`）。
  - 在独立 Oxlint 项目中需要先安装 `oxlint-tsgolint`，再开启 `options: { typeAware: true }`。
- `.oxlintrc.json` 的 `extends` 只认文件路径、不认包名，推荐使用 `vite.config.ts`（Vite+）或 `oxlint.config.ts`。
- `.oxfmtrc.json` 没有 `extends` 字段，纯 JSON 里无法引用此包，请使用 `vite.config.ts`（Vite+）或 `oxfmt.config.ts`。
- 源码结构：lint 规则在 `src/lint/`，格式化配置在 `src/fmt/index.ts`，lint 与 fmt 共用的忽略列表在 `src/core/ignore-patterns.ts`。

## 开发

```bash
vp install
vp check
vp test
vp pack        # 产物输出到 dist/
```

## License

MIT
