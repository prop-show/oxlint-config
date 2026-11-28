import type { OxlintConfig } from "vite-plus/lint";

import { typescript } from "./typescript.ts";

/** React 项目，继承 typescript 规则并启用 react / jsx-a11y 插件。 */
export const react = {
  ...typescript,
  plugins: [...typescript.plugins, "react", "jsx-a11y"],
  rules: {
    ...typescript.rules,
    // 现代 React（17+ automatic JSX runtime）不需要手动引入 React
    "react/react-in-jsx-scope": "off",
    // 关闭与经典 react-hooks 规则重复报错的 React Compiler 规则
    "react/hooks": "off",
    "react/exhaustive-effect-dependencies": "off",
    "react/rules-of-hooks": "error",
    "react/jsx-no-script-url": "error",
    "react/no-unknown-property": "error",
    "react/no-unstable-nested-components": "error",
    "react/no-deriving-state-in-effects": "error",
    "react/preserve-manual-memoization": "warn",
    "react/void-use-memo": "warn",
    // jsx-a11y 在 oxlint 中全部归属 correctness（error），高摩擦交互规则降级为 warn
    "jsx-a11y/click-events-have-key-events": "warn",
    "jsx-a11y/no-static-element-interactions": "warn",
    "jsx-a11y/no-noninteractive-element-interactions": "warn",
    "jsx-a11y/no-autofocus": "warn",
    "jsx-a11y/label-has-associated-control": "warn",
    "jsx-a11y/media-has-caption": "warn",
  },
  env: { builtin: true, browser: true },
} satisfies OxlintConfig;
