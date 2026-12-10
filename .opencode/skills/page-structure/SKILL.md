---
name: page-structure
description: Defines fastoria-next App Router page structure and grouping — public/landing vs auth-area vs admin route groups, which layout/shell wraps each, where providers and guards live, and the reference→route map. Use FIRST, before creating or converting any page, to decide where the page and its layouts belong.
---

# Page Structure

This skill is the architecture source of truth for how pages are grouped in
`fastoria-next`. Load it **before** creating or converting any page, then load
only the rule skills that match the files you will touch.

The key idea: **grouping first**. Decide whether the page belongs to the public
(landing) area, the auth area, or the admin area, and reuse that group's layout
instead of rebuilding a shell per page.

## Reference route map

The reference routes come from `../fastoria/src/main.tsx`:

| Reference path | Reference element | Group |
| --- | --- | --- |
| `/` | `LandingPage` | public |
| `/login` | `LoginPage` (`AuthLayout`) | auth-area |
| `/admin` | `AdminDashboardPage` (`AdminLayout`) | admin |
| `/admin/lomba` | `AdminCompetitionPage` | admin |
| `/admin/kategori` | `AdminCategoryPage` | admin |
| `/admin/pengaturan` | `AdminEventSettingsPage` | admin |
| `*` | `NotFoundPage` | root |

## Target app tree (agreed grouping)

```
src/app/
  layout.tsx                 # root: <html>/<body>, metadata, app-wide client providers
  globals.css
  font.css
  error.tsx                  # route error boundary (replaces ErrorBoundary)
  global-error.tsx
  not-found.tsx              # NotFoundPage

  (public)/
    layout.tsx               # MainLayout: Navbar + main + Footer
    page.tsx                 # LandingPage  ->  "/"

  (auth-area)/
    layout.tsx               # AuthBootstrap: client auth provider only, no visual shell
    login/
      layout.tsx             # AuthLayout (centered card shell)
      page.tsx               # LoginPage  ->  "/login"
    admin/
      layout.tsx             # AdminLayout shell + server-side guard
      page.tsx               # AdminDashboardPage  ->  "/admin"
      lomba/page.tsx         # -> "/admin/lomba"
      kategori/page.tsx      # -> "/admin/kategori"
      pengaturan/page.tsx    # -> "/admin/pengaturan"
```

The `(public)` and `(auth-area)` folders are **route groups** (parentheses): they
do not appear in the URL. `(auth-area)` wraps both `login` and `admin`, mirroring
the reference `AuthBootstrap` that bootstraps auth for the login + admin area.

## What each group is for

| Group | Purpose | Shell | Auth |
| --- | --- | --- | --- |
| `(public)` | Landing / marketing, unauthenticated | `MainLayout` | none |
| `(auth-area)` | Auth bootstrap for login + admin | none (provider only) | client provider |
| `login` | Sign-in page | `AuthLayout` | redirect away if already signed in |
| `admin` | Admin screens | `AdminLayout` + guard | server-side session check |
| root | document, metadata, toaster, errors, 404 | — | — |

## Layout responsibilities

- `src/app/layout.tsx` — `<html>`/`<body>`, metadata, app-wide client providers
  (`Toaster`). Keep it thin; no page-specific shell.
- `src/app/(public)/layout.tsx` — renders `MainLayout` (`Navbar` + `<main>` +
  `Footer`). Fetch `event_settings` server-side when possible and pass plain data
  to client children.
- `src/app/(auth-area)/layout.tsx` — mounts the auth provider (`useAuthInit`
  equivalent). **No visual markup**; it only bootstraps auth state for its
  children.
- `src/app/(auth-area)/login/layout.tsx` — renders `AuthLayout` for the login
  card.
- `src/app/(auth-area)/admin/layout.tsx` — renders `AdminLayout` shell and does
  the **server-side** session check, redirecting to `/login?from=<path>` when
  unauthenticated.

## Provider and guard placement

- `Toaster` (sonner) → root layout, once.
- Auth provider / `useAuthInit` → `(auth-area)/layout.tsx`, once. Do not mount it
  again inside login or admin.
- Authorization → server check in `admin/layout.tsx`. A client-side guard is only
  for UI transitions, never for security.
- Only serializable props may cross from a server layout into a client shell.

## Import direction

```
src/app/<group>/page.tsx
  -> group layout (same folder)
  -> src/components, src/hooks, src/store, src/utils, src/types
```

- Pages may import components, hooks, utils, types.
- Components must **not** import from `src/app` or another page.
- A page must **not** import another page's code.
- Shared code lives in `src/components`, `src/hooks`, `src/store`,
  `src/utils`, `src/types` — never inside a route folder.

## Data flow

Initial data is fetched on the server (page or layout) and passed into client
components through serializable props; client components own interaction only.
Do not fetch the same initial data again on the client. Details and boundary
rules: `rules-server-client`.

## Page creation checklist

1. Pick the group (public / auth-area / admin) from the route map.
2. Create the route folder and `page.tsx`. Default to a Server Component.
3. Reuse the group `layout.tsx`; only add a layout if a shell is missing — do not
   duplicate an existing shell.
4. Convert the page's dependencies with the matching rule skills
   (`rules-components`, `rules-hooks`, `rules-data`, `rules-styling`).
5. Put page-specific metadata in the route segment, not the root layout.
6. Verify the route path and run lint/build.

## What not to do

- Do not create `src/pages/**` (that is the Next Pages Router) or use
  `react-router` (`BrowserRouter`, `Routes`, `Outlet`, `Navigate`).
- Do not duplicate `MainLayout` / `AdminLayout` / `AuthLayout` inside a page.
- Do not add SPA rewrites in `vercel.json`.
- Do not rely on a client-only guard for authorization.
- Do not add `"use client"` to a layout just to use a hook in a page; isolate the
  interactive child instead.
