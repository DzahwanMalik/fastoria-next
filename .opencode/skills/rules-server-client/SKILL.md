---
name: rules-server-client
description: Server/client boundary rules for fastoria-next — default to Server Components, fetch data on the server, pass serializable data through props into client components, put "use client" on the smallest interactive leaf, and use loading/error/auth boundaries correctly. Use when converting any page/layout that fetches data or renders client components.
---

# Rules: Server / Client Boundary

Load this skill for any page or layout that has data and/or client interaction.
The core concept: **data is fetched on the server, then flows through
serializable props into client components.** Client components are for
interactivity, not for fetching initial page data.

For where the page lives, read `page-structure` first. For the data layer itself,
read `rules-data`.

## Environment map

| | On the server | In the browser |
| --- | --- | --- |
| **Server Component** | Yes | No |
| **Client Component** | Yes (HTML) | Yes (hydration) |

- Layouts and pages are Server Components by default.
- `"use client"` marks the **boundary**: everything a Client Component imports
  enters the client bundle.
- **Code** crosses the boundary through imports. **Data** crosses through props,
  and it must be serializable.

## Data flow (the rule)

```
Server page/layout (async)
  -> server data helper (Supabase server client)
  -> plain, serializable data
  -> <ClientIsland data={data} />
       -> state / effects / event handlers
       -> client fetch only for interaction, refresh, or realtime
```

- Initial data is fetched on the server during render, close to the source.
- Do **not** re-fetch that same data on mount in a client `useEffect`.
- Client-side fetching is allowed only when the request depends on client state,
  user interaction, refresh, or a realtime subscription.
- Mutations: use a Server Function (`"use server"`) or a route handler, then
  revalidate/refresh. Do not pass event handlers across the boundary.

## What can cross the boundary (props)

Serializable (OK):

- primitives, arrays, plain objects, `null` / `undefined`
- `Date`, `Map`, `Set`, `BigInt` (RSC serialization)
- rendered React elements, e.g. Server Components passed as `children`
- Server Functions (`"use server"`) — cross as references

Not serializable (do NOT pass):

- event handlers or arbitrary functions (`onClick`, callbacks)
- class instances, DOM refs
- the Supabase client, router, or other live objects
- secrets or server-only values (props are serialized to the browser)

The TypeScript plugin allows a function prop only when its name is `action` or
ends in `Action`; other function props are flagged — that is the boundary telling
you to move the interaction into a client component.

## Where `"use client"` goes

- Put it on the **smallest leaf** that needs state, effects, event handlers,
  browser APIs, custom hooks, or React context.
- One directive at the entry of a client subtree is enough; do not repeat it on
  every imported file.
- Providers: make a client component that accepts `children` and render it as
  deep as possible (`<Provider>{children}</Provider>`).
- Do not mark a page or layout `"use client"` just to use a hook or fetch data.

## Pattern A — resolved data via props (default)

```tsx
// app/(public)/page.tsx  (Server Component)
import LandingView from "@/components/.../LandingView";
import { getLandingData } from "@/lib/landing";

export default async function Page() {
  const data = await getLandingData();
  return <LandingView data={data} />;
}
```

```tsx
// components/.../LandingView.tsx  (Client Component)
"use client";

import { useState } from "react";

import type { LandingData } from "./LandingView.types";

export default function LandingView({ data }: { data: LandingData }) {
  const [open, setOpen] = useState(false);
  return (
    <section onClick={() => setOpen((v) => !v)}>
      {data.title}
    </section>
  );
}
```

The client component receives plain data and owns only interaction. Its props
types must be serializable.

## Pattern B — stream a promise (slow data)

The server can start the request and pass the pending promise as a prop; the
client reads it with `use()` inside the nearest `<Suspense>` fallback. This is
still server-fetched data, not a client fetch:

```tsx
// Server
const dataPromise = getLandingData();
return <LandingView dataPromise={dataPromise} />;
```

```tsx
// Client
"use client";
import { use } from "react";

export default function LandingView({ dataPromise }: Props) {
  const data = use(dataPromise);
  return <section>{data.title}</section>;
}
```

Use Pattern A unless streaming is actually needed.

## Server-rendered slots

Pass rendered Server Components as `children` (or another element prop) to a
client wrapper. The client sees the rendered output, not the server code:

```tsx
// Server
<ClientModal>
  <ServerRenderedContent />
</ClientModal>
```

Do not import a server-only helper into a client component — it would be bundled
for the browser. Keep server helpers server-only and call them in the Server
Component.

## Loading, error, and not-found boundaries

- `loading.tsx` per route segment, or `<Suspense fallback={...}>` around slow
  server components.
- `error.tsx` must be a Client Component (`"use client"`) and receives `reset`.
  Use `global-error.tsx` for root failures.
- `not-found.tsx` and `notFound()` for missing data.
- Do not render a client "loading" spinner for initial server data; let the
  server/Suspense handle it.
- Reference mapping: `LandingLoading` → `loading.tsx`/Suspense, `LandingError` /
  `ErrorBoundary` → `error.tsx`.

## Auth across the boundary

- Server: read/validate the session with the server Supabase client,
  `redirect()` before rendering protected content.
- Pass only serializable user fields needed by the UI into client components.
- Client: auth state is for UI only; never make authorization decisions in a
  client component or client guard.

## Reference mapping

The reference fetches mostly on mount via hooks. In Next:

| Reference hook | Target |
| --- | --- |
| `useEventSettings`, `useLandingCompetitions`, `useCompetitions`, `useCategories`, `useDashboardStats` | fetch initial data on the server; pass props |
| `useAuthInit` / auth store | server session check + client provider (`children`) |
| `ErrorBoundary` | `error.tsx` / `global-error.tsx` |
| `LandingLoading` | `loading.tsx` / `<Suspense>` |

Keep hooks only for client-side refresh/interaction/realtime; see `rules-hooks`.

## Anti-patterns

- `"use client"` on a page/layout to satisfy one hook or one button.
- `useEffect` + fetch for data the server can provide.
- Passing the Supabase client, router, callbacks, or event handlers as props.
- Fetching the same data on the server and again on the client.
- Importing server-only code into a client component.
- Reading `window` / `localStorage` at module top level.
- Passing secrets or full DB rows the UI does not need.

## Checklist

- Initial data comes from a Server Component/layout.
- Client components receive serializable props (no functions, no live objects).
- `"use client"` is on the smallest interactive leaf.
- Loading/error states use route boundaries or Suspense.
- Authorization is a server-side check.
- `npm run lint` and `npm run build` pass with no serialization errors.
