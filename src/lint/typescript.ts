import type { OxlintConfig } from "vite-plus/lint";

import { base } from "./base.ts";

/** TypeScript 项目通用。 */
export const typescript = {
  ...base,
  rules: {
    ...base.rules,
    "typescript/consistent-type-imports": ["error", { fixStyle: "separate-type-imports" }],
    "typescript/no-import-type-side-effects": "error",
    "typescript/array-type": ["error", { default: "array-simple" }],
    "typescript/no-explicit-any": "warn",
    "typescript/no-non-null-assertion": "warn",
  },
} satisfies OxlintConfig;
