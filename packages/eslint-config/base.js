import eslintJs from "@eslint/js";
import { defineConfig } from "eslint/config";
import eslintConfigPrettier from "eslint-config-prettier";
import eslintConfigTurbo from "eslint-config-turbo/flat";
import eslintPluginTurbo from "eslint-plugin-turbo";
import eslintPluginImport from "eslint-plugin-import";
import eslintPluginPrettier from "eslint-plugin-prettier/recommended";
import eslintPluginVitest from "@vitest/eslint-plugin";
import eslintPluginNoRelativeImportPaths from "eslint-plugin-no-relative-import-paths";
import eslintPluginPromise from "eslint-plugin-promise";
import eslintPluginUnusedImports from "eslint-plugin-unused-imports";
import eslintPluginDepend from "eslint-plugin-depend";
import eslintPluginCompat from "eslint-plugin-compat";
import eslintPluginNoBarrelFiles from "eslint-plugin-no-barrel-files";
import tseslint from "typescript-eslint";

/**
 * A shared ESLint configuration for the repository.
 *
 * @type {import("eslint").Linter.Config}
 * */
const baseConfig = defineConfig(
  eslintJs.configs.recommended,
  eslintConfigPrettier,
  eslintConfigTurbo,
  eslintPluginPrettier,
  tseslint.configs.recommended,
  eslintPluginImport.flatConfigs.recommended,
  eslintPluginPromise.configs["flat/recommended"],
  eslintPluginDepend.configs["flat/recommended"],
  eslintPluginCompat.configs["flat/recommended"],
  eslintPluginNoBarrelFiles.flat,
  {
    plugins: { "unused-imports": eslintPluginUnusedImports },
    rules: { "unused-imports/no-unused-imports": "error" },
  },
  {
    plugins: {
      turbo: eslintPluginTurbo,
    },
    rules: {
      "turbo/no-undeclared-env-vars": "warn",
    },
  },
  {
    files: ["**/*.spec.{js,jsx,ts,tsx}"],
    plugins: {
      vitest: eslintPluginVitest,
    },
    rules: {
      ...eslintPluginVitest.configs.recommended.rules,
      "vitest/no-focused-tests": "error",
      "vitest/no-disabled-tests": "warn",
    },
  },
  {
    plugins: {
      "no-relative-import-paths": eslintPluginNoRelativeImportPaths,
    },
  },
  {
    ignores: ["dist/**", "**/node_modules/"],
  },
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    rules: {
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "separate-type-imports" },
      ],
      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "typeLike",
          format: ["PascalCase"],
        },
      ],
      "@typescript-eslint/prefer-nullish-coalescing": "error",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          args: "all",
          argsIgnorePattern: "^_",
          caughtErrors: "all",
          caughtErrorsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "import/order": [
        "error",
        {
          "newlines-between": "always",
          groups: [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "object",
            "index",
            "type",
          ],
        },
      ],
      "promise/catch-or-return": "error",
      "promise/param-names": "error",
    },
  },
  {
    settings: {
      "import/internal-regex": "^~/",
      "import/resolver": {
        typescript: {
          alwaysTryTypes: true,
        },
      },
    },
  },
);

export default baseConfig;
