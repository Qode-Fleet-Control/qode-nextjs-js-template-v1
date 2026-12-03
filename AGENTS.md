<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Conventions

- Keep the request logger: every HTTP request must log one JSON line with status and duration (Monitoring tab).

## UI: use the design kit

- Read `DESIGN.md` before any UI work. Pick the layout that fits the product (DESIGN.md §1;
  a sidebar only for admin/business tools), then build screens from
  `components/ui` (every shadcn/ui component is installed) and the example
  pages in `examples` (routes in `app/examples`).
- Colours only from tokens (`bg-primary`, `text-muted-foreground`...), never `#hex`,
  `rgb()` or palette classes like `bg-blue-500`. The brand colour is one import in
  `app/globals.css`.
- Every data screen has loading, empty and error states (`components/layout/states.jsx`).
- The first UI ticket renames the app in `config/site.ts` (the browser title reads it too):
  "Scaffold" never reaches a shipped page.
- Dates, prices and numbers go through `@/lib/format`; the signed-in user and Sign out go
  in the layout's `user` prop, not in the page body.
- `examples` is reference material and answers 404 in production; don't link to it.
- Next.js: interactive files start with `"use client"`; a server page cannot pass functions
  (icons in nav lists, `onSignOut`) to the layouts. See DESIGN.md §8.
