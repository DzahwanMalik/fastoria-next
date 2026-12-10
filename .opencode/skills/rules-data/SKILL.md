---
name: rules-data
description: Data and Supabase rules for fastoria-next — inspect the live schema with the Supabase MCP, generate src/types/database.ts, map VITE_* env keys to NEXT_PUBLIC_*, split browser/server clients, preserve query behavior and RLS, and keep auth correct. Use when a page touches Supabase, auth, or database types.
---

# Rules: Data & Supabase

Load this skill when the page touches Supabase, authentication, or
`src/types/database.ts`.

## Inspect before writing

Use the Supabase MCP for the live project — do not guess or copy stale reference
types:

- `list_tables` / `execute_sql` / `list_migrations` for schema and policies.
- `generate_typescript_types` for types.
- Read the reference hook/query you are porting.

## Types

- Write generated types to `src/types/database.ts`.
- Keep the reference helper shape: `Tables<"...">`, `TablesInsert<"...">`,
  `TablesUpdate<"...">`.
- Type every query result; no `any`.

## Environment

- Client-exposed keys only: `NEXT_PUBLIC_SUPABASE_URL`,
  `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- Map reference keys: `VITE_SUPABASE_URL` → `NEXT_PUBLIC_SUPABASE_URL`,
  `VITE_SUPABASE_ANON_KEY` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- Never expose or commit a service role/secret key. Never log keys.

## Clients

- Browser client: one client for client components (singleton in
  `src/utils/supabase.ts`).
- Server client: for Server Components / route handlers, using cookies. The
  standard package is `@supabase/ssr`; if it is not installed, **flag the install
  to the orchestrator** — do not install it or edit `package-lock.json`.
- Never create a client with a service role in app code.
- Follow `rules-server-client`: use the server client in Server Components and
  pass plain, serializable data to client components as props. Do not pass the
  client object itself across the boundary.

## Queries

- Preserve the reference table, selected columns, filters, ordering, and error
  handling.
- Check `error` explicitly; keep the reference's user-facing behavior.
- Respect RLS: inspect policies, do not try to bypass them.

## Auth

- Client state: `getSession` / session listener.
- Server authorization: `getUser` (validated) in the admin layout.
- Preserve sign-in/out and the post-login `?from=` redirect.
- Unsubscribe realtime channels on cleanup.
