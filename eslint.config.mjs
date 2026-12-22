import convexPlugin from "@convex-dev/eslint-plugin"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"
import { defineConfig, globalIgnores } from "eslint/config"

const MAX_FILE_LINES = 200

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  ...convexPlugin.configs.recommended,
  globalIgnores([
    ".next/**",
    "coverage/**",
    "next-env.d.ts",
    "convex/_generated/**",
    ".agents/**",
    ".claude/**",
  ]),
  {
    files: ["**/*.{ts,tsx,mjs}"],
    rules: {
      "max-lines": ["error", { max: MAX_FILE_LINES }],
      "@typescript-eslint/no-unused-vars": "error",
    },
  },
  {
    files: ["convex/**/*.ts", "features/**/*.{ts,tsx}", "app/**/*.{ts,tsx}"],
    ignores: ["**/*.test.ts", "**/constants.ts"],
    rules: {
      "no-magic-numbers": ["error", { ignore: [-1, 0, 1], enforceConst: true }],
    },
  },
  {
    files: ["convex/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: ["@/app/*", "@/features/*", "@/components/*"] },
      ],
    },
  },
  {
    files: ["features/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": ["error", { patterns: ["@/app/*"] }],
    },
  },
  {
    files: ["components/ui/**", "hooks/use-mobile.ts"],
    rules: {
      "max-lines": "off",
      "react-hooks/set-state-in-effect": "off",
    },
  },
])
