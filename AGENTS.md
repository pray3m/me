<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project

Personal portfolio site `premgautam.com` — Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4. Package manager is **pnpm** (version pinned in `packageManager`; use the official standalone pnpm, not corepack) on Node 26 LTS. No test runner is configured.

## Commands

```bash
pnpm dev           # next dev --turbo
pnpm build         # next build
pnpm start         # serve production build

pnpm lint          # biome check .            (lint + format check)
pnpm lint:fix      # biome check --write .     (autofix + format)
pnpm lint:strict   # biome ci .                (CI mode, used in .github/workflows/lint.yml)
pnpm format        # biome format --write .
pnpm typecheck     # tsc --noEmit --incremental false
```

Tooling is **Biome**, not ESLint/Prettier. Husky `pre-commit` runs `lint-staged` (biome on staged files); `commit-msg` runs commitlint (Conventional Commits + a custom `vercel` type). Match Biome's enforced style: no semicolons, double quotes, 2-space indent, 80-col width, es5 trailing commas. `noExcessiveCognitiveComplexity` is an **error**, and Tailwind classes inside `cn`/`cva`/`cx`/`clsx`/`twMerge` must be sorted (autofix with `pnpm lint:fix`).

## Path aliases

`@/*` maps to the repo root (see [tsconfig.json](tsconfig.json)) — e.g. `@/components`, `@/modules`, `@/services`, `@/lib/utils`, `@/common`, `@/data`, `@/hooks`. (There is also a stale `db` alias pointing at a nonexistent `common/lib/prisma`; ignore it — see Gotchas.)

## Architecture

Layered by responsibility. Adding a page typically touches an `app/` shell + a `modules/` component, reusing primitives from `components/`.

- **[app/](app/)** — App Router. Route files (`page.tsx`) are thin shells: they set `metadata`, wrap content in `@/components/ds/container` + `page-heading`, and render a feature component from `modules/`. Don't put feature logic here.
- **[modules/](modules/)** — feature UI grouped by domain (`home`, `about`, `blog`, `dashboard`, `projects`, `contact`, `cmdpalette`), each as `modules/<feature>/components/*.tsx`. This is where page-specific composition lives.
- **[components/](components/)** — three distinct buckets, keep them separate:
  - **[components/ui/](components/ui/)** — shadcn/ui primitives (base-nova style on Base UI, see [components.json](components.json)). Generated; add via the shadcn CLI rather than hand-authoring.
  - **[components/ds/](components/ds/)** — the project's own design-system wrappers (`container`, `page-heading`, `button`, etc.) with a barrel [index.ts](components/ds/index.ts). Prefer these in app/module code.
  - **[components/blocks/](components/blocks/)** — composite app widgets (`CommandPalette`, `NowPlayingBar`, `MarkdownRenderer`, `ThemeToggle`…).
  - **[components/layout/](components/layout/)** — the sidebar shell wrapping every page.
- **[services/](services/)** — external API clients: `assistant` (AI SDK via the Vercel AI Gateway, `server-only`), `github`, `wakatime`, `spotify`, plus `fetcher` (a plain `fetch` + `res.json()` helper). Keep all third-party calls here.
- **[app/api/](app/api/)** — only two handlers: `chat` and `now-playing`. There are **two** data-fetching shapes, not one:
  - Client-side (`now-playing`): client → `fetcher` via react-query → `app/api/now-playing` → `services/spotify`.
  - Server-side (dashboard): the `github` and `wakatime` services are called **directly from Server Components** ([Contributions](modules/dashboard/components/Contributions/Contributions.tsx), [CodingActive](modules/dashboard/components/CodingActive/CodingActive.tsx)) with no API route in between. Don't add one out of habit.
- **[common/](common/)** — `constant/` (static content like careers, credentials, menu, stacks), `context/` (React contexts), `lib/`, `styles/fonts.ts`, `types/`.
- **[data/projects.ts](data/projects.ts)** — static project content; drives `generateStaticParams` for `/projects/[slug]`.

### Providers & global features

[app/providers.tsx](app/providers.tsx) (`ProvidersSandwich`) nests: `LazyMotion` (`motion/react`, `domAnimation` features only) → `MotionConfig` (`reducedMotion="user"`) → `ThemeProvider` (next-themes, class-based dark mode) → `CommandPaletteProvider` → `QueryClientProvider` (@tanstack/react-query) + `CommandPaletteMount`.

The **command palette (cmd+k)** is the AI feature: `useChat` (`@ai-sdk/react`) streams from `/api/chat`, which checks Vercel BotID, validates the conversation with Zod, and calls `services/assistant` (`streamText` through the AI Gateway: `anthropic/claude-haiku-5.5` with fallback models, so one retired model can't break it). Answers are grounded only in the site's own public data via [lib/portfolio-context.ts](lib/portfolio-context.ts); limits live in [common/constant/assistant.ts](common/constant/assistant.ts). BotID's client half is [instrumentation-client.ts](instrumentation-client.ts). It is **lazily loaded** — `CommandPaletteMount` `dynamic()`-imports it and mounts it on first open, keeping cmdk/dialog code out of every route's initial bundle; the AI chat UI (`AiChat`, AI SDK client, markdown) is a second dynamic import that loads only when someone asks a question. Because of that the cmd+k / Escape listener lives in `CommandPaletteProvider`, **not** in the palette: if the palette owned its own shortcut, the shortcut wouldn't exist until something else had already opened it. Keep it that way.

Analytics is Umami (script in [app/layout.tsx](app/layout.tsx)).

## Environment

Copy [.env.example](.env.example). Keys: `SITE_URL`, `SPOTIFY_*`, `WAKATIME_API_KEY`, `GITHUB_READ_USER_TOKEN` (validated in [lib/env.ts](lib/env.ts), server-only). The assistant needs AI Gateway auth: automatic (OIDC) on Vercel; locally run `vercel link` + `vercel env pull` (writes a short-lived `VERCEL_OIDC_TOKEN`) or set `AI_GATEWAY_API_KEY`. `/api/chat` sets its own `maxDuration`.

## Commit messages

- **Conventional Commits** (enforced by commitlint; custom `vercel` type also allowed) with a **slightly creative twist (dont be overly robotic)** — the subject line should be informative but have personality, not robotic.
- Subject: lowercase `type(scope): summary`, imperative mood, no trailing period.
- Add a short body only when the _why_ isn't obvious from the subject.
- **Never** add Claude as a co-author or include any `Co-Authored-By`/"Generated with" trailer.
- Unless told otherwise, commit everything currently staged in a single commit; don't stage extra files yourself.

## Gotchas

- **There is no database.** All content is static (`data/projects.ts`, `common/constant/`). The `db` tsconfig alias still points at a nonexistent `common/lib/prisma` — ignore it, or delete it.
- **Never import from the `@/components/ds` barrel in page or module code.** [index.ts](components/ds/index.ts) re-exports Dialog, Select, DropdownMenu, Tabs, Tooltip, Accordion, Form (→ react-hook-form) and Sonner, so pulling one heading off it drags the whole design system into that route's bundle. Three such imports were costing the homepage 278 KB. Always import the leaf: `@/components/ds/section-heading`, not `{ SectionHeading } from "@/components/ds"`.
- **Icons come from `react-icons` only.** UI glyphs use its Tabler set (`react-icons/tb`, `TbX`), and real brand/stack logos use Simple Icons (`react-icons/si`, see `common/constant/stack-icons.tsx`). Don't add lucide-react or `@tabler/icons-react`. shadcn has no react-icons option, so `components.json` keeps `iconLibrary: "tabler"` because the names map 1:1. After `shadcn add`, change `import { IconFoo } from "@tabler/icons-react"` to `import { TbFoo } from "react-icons/tb"`, rename the usages, and `pnpm remove @tabler/icons-react` if the CLI added it. react-icons default to `1em`, not 24px, so give icons outside shadcn components an explicit size.
- Class merging uses shadcn's [`cn`](https://github.com/shadcn-ui/cn) package (a compiled drop-in for clsx + tailwind-merge; both are gone, and `next.config.mjs` aliases the `clsx` that class-variance-authority still imports to `cn`). `@/lib/utils` just re-exports it, and plain joins use `import { clsx } from "cn"`. New shadcn components import `from "cn"` directly, which is fine — it's the same function. After `shadcn add --overwrite`, run `pnpm exec biome check --write --unsafe components/ui` to re-sort classes.
- `components/ui` (shadcn, generated) vs `components/ds` (hand-written wrappers) are easy to confuse — check which one a name lives in before editing.
- **The blog is a stub.** `BLOG_DATA` in [BlogList.tsx](modules/blog/components/BlogList.tsx) is an empty array rendering an empty state, and `/blog` is `noIndex`. There is no `blog/[slug]` route.
- There is **no AOS**, no SWR, and no route progress bar, whatever older docs or commit messages suggest. Scroll/motion work goes through `motion/react`'s `LazyMotion` (the `motion` package, formerly framer-motion).

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
