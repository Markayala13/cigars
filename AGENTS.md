<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Don Luis Cigars website

Single-page marketing site for Don Luis Cigars (Phoenix, Arizona).

## Commands
- `npm run dev` — dev server
- `npm run check` — lint + typecheck + build

## Structure
- `src/components/sites/donluis/content.ts` — copy, links, contact and media paths
- `src/components/sites/donluis/*.tsx` — sections; `donluis.css` — styles
- `public/sites/donluis/` — media

## Code style
- TypeScript strict, no `any`; named exports; 2-space indentation
- All visible text in American English
