---
name: rules-components
description: Component conversion rules for fastoria-next — atomic folder layout (atoms/molecules/organisms), the .tsx/.types.ts/.constants.ts/.utils.ts/.schema.ts/index.ts file pattern, barrel exports, props typing, atomic composition, and where to put "use client". Use when converting or creating any file under src/components.
---

# Rules: Components

Load this skill when converting or creating anything under `src/components`.
For page placement, read `page-structure` first.

## Location and file pattern

Preserve the reference structure exactly:

```
src/components/<atoms|molecules|organisms>/<PascalName>/
  <PascalName>.tsx            # component
  <PascalName>.types.ts       # props + local types
  <PascalName>.constants.ts   # only if the reference has it
  <PascalName>.utils.ts       # only if the reference has it
  <PascalName>.schema.ts      # forms (react-hook-form + zod), if present
  index.ts                    # barrel
```

- Keep the reference folder names (e.g. `EventSettingsForms`, `AdminSidebar`).
- Do not flatten, rename, or merge folders.
- A component that is only used by one page still lives under `src/components`,
  not inside the route folder.

## Barrel export

Match the reference `index.ts`:

```ts
export { default } from "./Badge";
export * from "./Badge.types";
```

Import through the barrel: `@/components/atoms/Badge`, not
`@/components/atoms/Badge/Badge`.

## Component shape

- `import type { JSX } from "react";`
- `export default function Name(props: NameProps): JSX.Element { ... }`
- Declare `NameProps` (and unions) in `Name.types.ts`.
- Extend native element props when the reference does:
  `interface BadgeProps extends HTMLAttributes<HTMLElement>`.
- Accept and forward `className`, `ref`, and `...rest` where the reference does.
- Keep the reference's default export + barrel; add a named export only if the
  reference has one.

## Atomic composition

- `atoms` — primitives only; no domain/data/hook imports.
- `molecules` — compose atoms.
- `organisms` — compose molecules/atoms and may use hooks.
- Never import from `src/app` or from a page. Never import another page's code.

## Client boundary

- Add `"use client"` (first line) only when the component uses React state/
  effects, event handlers, browser APIs (`window`, `document`, `localStorage`),
  context, or client-only libraries.
- Put `"use client"` on the **smallest** interactive leaf. Keep parents as Server
  Components where possible.
- Never pass functions or non-serializable values from a server component into a
  client component.

## Types and lint

- No `any`; use a real type, `unknown`, or a generic.
- Use `import type` / inline `type` for type-only imports.
- Sort imports per the `required-lint-rules` skill.
- Do not add comments; drop reference comments while porting.

## Assets and icons

- `@/assets/**` imports → `public/**` with a stable path (or a static import if
  the component expects a module). Update `src`/imports; never inline base64.
- Use `next/image` only when behavior is unchanged (add
  `images.remotePatterns` if remote); otherwise keep `<img>` with explicit
  dimensions and report the choice.
- Keep `react-icons` imports as-is (`react-icons/fi`).
