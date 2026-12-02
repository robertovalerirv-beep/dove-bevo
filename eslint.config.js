import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  {
    ignores: [
      "dist/",
      "mobile-apps/web/.build/",
      "mobile-apps/web/components/tests/dist/",
      // Built by the mobile presentation tests, which verify runs after lint: a second
      // local verify would otherwise lint the bundles of the first one.
      "mobile-apps/web/tests/dist/",
      "mobile-apps/web/test-results/",
      "docs/materiali/", // local marketing material, not in the repository
      ".claude/worktrees/", // other sessions' checkouts of this repository (local only)
      "backup-*/",
      ".wrangler/",
      "public/data/",
      "playwright-report/",
      "test-results/",
      ".lighthouseci/",
      "worker-configuration.d.ts",
    ],
  },
  js.configs.recommended,
  tseslint.configs.strictTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // Model output and user text are never HTML (SPEC 13.4).
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']",
          message: "dangerouslySetInnerHTML is forbidden: render text only.",
        },
      ],
    },
  },
  {
    files: ["**/*.js", "**/*.mjs"],
    extends: [tseslint.configs.disableTypeChecked],
    // Node scripts and configs (no @types/node, no globals package).
    languageOptions: { globals: { process: "readonly", console: "readonly" } },
  },
);
