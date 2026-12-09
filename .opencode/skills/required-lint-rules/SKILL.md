---
name: required-lint-rules
description: Canonical list of lint rules required in fastoria-next — simple-import-sort, no `any`, no unused vars, type-only imports, react-hooks, and Next ignores. Use when configuring or converting ESLint, reviewing lint compliance, or porting the reference project's rules into `eslint.config.mjs`.
---

# Required Lint Rules

This is the single source of truth for lint requirements in `fastoria-next`.
Config lives in `eslint.config.mjs` (flat config) and must stay built on
`eslint-config-next` (`core-web-vitals` + `typescript`). Add the rules below
**on top of** the Next base — never replace it.

## Required rules

| Rule | Severity | Requirement |
| --- | --- | --- |
| `simple-import-sort/imports` | error | Imports use the agreed group order (see below). |
| `simple-import-sort/exports` | error | Exports are sorted. |
| `@typescript-eslint/no-explicit-any` | error | **No `any`.** Use a real type, `unknown`, or a generic. |
| `@typescript-eslint/no-unused-vars` | error | **No unused vars/args.** Prefix intentionally-unused args with `_`. |
| `@typescript-eslint/consistent-type-imports` | error | Import types with `import type` / inline `type`. |
| `react-hooks/rules-of-hooks` | error | From `eslint-config-next`; keep it on. |
| `react-hooks/exhaustive-deps` | warn/error | From `eslint-config-next`; keep it on. |

### simple-import-sort groups

Match the reference project exactly:

```js
"simple-import-sort/imports": [
  "error",
  {
    groups: [
      ["^react", "^@?\\w"],        // 1. React first, then third-party
      ["^@/"],                      // 2. Internal alias imports
      ["^\\u0000", "^.+\\.s?css$"], // 3. Side-effect imports & styles
      ["^\\."],                     // 4. Relative imports
    ],
  },
],
"simple-import-sort/exports": "error",
```

## Required ignores

Keep Next-specific ignore globs:

```js
globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"])
```

## Dropped from reference (do NOT add)

- `eslint-plugin-react-refresh` — Vite HMR only.

## Target shape

Keep the existing `eslint.config.mjs` base and append the rules above:

```js
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import simpleImportSort from "eslint-plugin-simple-import-sort";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    plugins: { "simple-import-sort": simpleImportSort },
    rules: {
      // rules from the table above
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
```

## Required dependencies

`eslint`, `eslint-config-next`, `eslint-plugin-simple-import-sort`,
`typescript`, `typescript-eslint`. Report missing packages; do not install
unless authorized.

## Verification

Run `npm run lint`. The config change is not done until lint runs with these
rules active (or every intentional deviation is reported).
