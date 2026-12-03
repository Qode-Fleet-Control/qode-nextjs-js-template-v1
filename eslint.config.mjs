import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // The design kit's shadcn/ui files are vendored as-is (DESIGN.md): don't edit or lint them.
    "components/ui/**",
    "hooks/use-mobile.js",
  ]),
]);

export default eslintConfig;
