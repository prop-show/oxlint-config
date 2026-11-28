import { expect, test } from "vite-plus/test";

import * as fmtEntry from "../src/fmt/index.ts";
import * as root from "../src/index.ts";
import * as lintEntry from "../src/lint/index.ts";

const { base, react, typescript, vue } = lintEntry;

test("每个入口只导出自己的东西", () => {
  expect(Object.keys(lintEntry).toSorted()).toEqual(["base", "react", "typescript", "vue"]);
  expect(Object.keys(fmtEntry)).toEqual(["fmt"]);
  expect(Object.keys(root).toSorted()).toEqual(["base", "fmt", "react", "typescript", "vue"]);
});

test("presets 共享 categories 与 ignorePatterns", () => {
  for (const preset of [typescript, react, vue]) {
    expect(preset.categories).toEqual(base.categories);
    expect(preset.ignorePatterns).toBe(base.ignorePatterns);
  }
});

test("base 统一插件并避免规则冲突", () => {
  expect(base.plugins).toEqual(["oxc", "unicorn", "typescript", "import", "promise"]);
  expect(base.rules["no-underscore-dangle"]).toBe("off");
  expect(base.rules["import/no-unassigned-import"]).toBe("off");
  expect(base.rules["no-unused-vars"]).toEqual([
    "error",
    {
      args: "after-used",
      argsIgnorePattern: "^_",
      varsIgnorePattern: "^_",
      caughtErrorsIgnorePattern: "^_",
      destructuredArrayIgnorePattern: "^_",
    },
  ]);
});

test("typescript 在 base 之上补 TS 规则", () => {
  expect(typescript.rules).toMatchObject(base.rules);
  expect(typescript.rules["typescript/no-explicit-any"]).toBe("warn");
  expect(typescript.rules["typescript/consistent-type-imports"]).toEqual([
    "error",
    { fixStyle: "separate-type-imports" },
  ]);
});

test("react 继承 typescript 规则并避免误报与重复报错", () => {
  expect(react.plugins).toContain("react");
  expect(react.plugins).toContain("jsx-a11y");
  expect(react.rules).toMatchObject(typescript.rules);
  expect(react.rules["react/rules-of-hooks"]).toBe("error");
  expect(react.rules["react/react-in-jsx-scope"]).toBe("off");
  expect(react.rules["react/hooks"]).toBe("off");
  expect(react.rules["react/exhaustive-effect-dependencies"]).toBe("off");
  expect(react.rules["jsx-a11y/click-events-have-key-events"]).toBe("warn");
});

test("vue 开 vue 插件", () => {
  expect(vue.plugins).toContain("vue");
});

test("lint 与 fmt 共用同一份 ignorePatterns", () => {
  expect(base.ignorePatterns).toBe(fmtEntry.fmt.ignorePatterns);
  expect(fmtEntry.fmt.ignorePatterns).toContain("**/dist/**");
  expect(fmtEntry.fmt.sortImports).toBe(true);
});
