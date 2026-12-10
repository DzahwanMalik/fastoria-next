---
name: rules-hooks
description: Hook and state conversion rules for fastoria-next — src/hooks/useX.ts naming, client-only consumption, effect cleanup, Next navigation hooks, zustand store initialization, auth provider placement, and hook/data return shapes. Use when converting src/hooks, src/store, or component logic that lives in a hook.
---

# Rules: Hooks & State

Load this skill when converting `src/hooks/**`, `src/store/**`, or a component
whose logic is a hook. Read `page-structure` first for where providers live.

## Location and naming

- Hooks: `src/hooks/useX.ts`, named export `useX`.
  Keep reference names and signatures (`useCountdown`, `useAuth`, `useEventSettings`, ...).
- Stores: `src/store/xStore.ts` (zustand), named export `useXStore`.
- Preserve reference return shapes, e.g.
  `{ timeLeft, formatNumber }`, `{ data, loading, error, refetch }`.

## Client-only rules

- A hook that uses state, effects, or browser APIs must be **consumed inside a
  `"use client"` component**. The directive goes on the consuming component, not
  on the hook file — unless the hook module touches browser APIs at import time.
- Never call a hook from a Server Component.
- Do not read `window`, `document`, or `localStorage` at module top level (SSR
  crash). Guard them inside effects.

## Correctness

- Always clean up effects: `clearInterval`, `clearTimeout`, `removeEventListener`,
  and Supabase realtime `.unsubscribe()`.
- Keep `react-hooks/exhaustive-deps` satisfied; do not add `eslint-disable`.
- Type inputs and outputs explicitly; no `any`.

## Navigation

- Use `next/navigation`: `useRouter`, `usePathname`, `useSearchParams`.
- Do not use `react-router` (`useNavigate`, `useLocation`, `Navigate`).

## Auth and state

- `useAuthInit` → a client provider mounted in `(auth-area)/layout.tsx`, once.
- `useAuth` → a client hook backed by the store/context.
- Authorization is a **server-side** check in `admin/layout.tsx`; client state is
  only for UI.
- Do not duplicate a provider in login and admin.

## Data hooks

- Follow `rules-server-client`: initial page data is fetched on the server and
  passed through props. Use a hook only when the request depends on client state,
  interaction, refresh, or a realtime subscription.
- Keep the reference's fetch-on-mount behavior and return shape only for genuinely
  client-side data.
- Use the Supabase client and env conventions from `rules-data`.
