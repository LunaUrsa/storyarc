import { fixupConfigRules } from "@eslint/compat";
import { FlatCompat } from "@eslint/eslintrc";
import js from "@eslint/js";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import importSort from "eslint-plugin-simple-import-sort";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
});

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    ignores: [".next/**", "node_modules/**", "out/**", "build/**"],
  },
  // 1. Base Next.js rules
  ...fixupConfigRules(compat.extends("next/core-web-vitals", "next/typescript")),
  
  // 2. Strict TypeScript and Custom Rules
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: "./tsconfig.json",
      },
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
      "simple-import-sort": importSort,
    },
    rules: {
      // THE "STRICT" STUFF
      "@typescript-eslint/no-explicit-any": "error",         // No 'any' allowed
      "@typescript-eslint/no-unused-vars": ["error", { "argsIgnorePattern": "^_" }],
      "@typescript-eslint/consistent-type-imports": "error", // Forces 'import type'
      "@typescript-eslint/no-floating-promises": "error",   // Forces you to handle async/await
      "no-console": ["warn", { allow: ["warn", "error"] }], // No random console logs
      
      // AUTO-SORT IMPORTS (The Innovation)
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
      
      // REACT/NEXT SPECIFIC
      "react/self-closing-comp": "error",                   // <Div></Div> -> <Div />
    },
  },
];