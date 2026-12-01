<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Pa-Hire Po — Agent Rules (`AGENTS.md`)

> **North Star:** Calm, high-contrast **Civic Career Utility** (Next.js 16, Tailwind v4, Supabase PostgreSQL + RLS, Gemini AI, Electron) for job discovery (LinkedIn, JobStreet, Indeed), honest match scoring, and ATS-safe resume tailoring. Full mirrors & playbooks: `Pa-Hire Po/07 - Agent Rules & Guidelines/`.

## 0. Mandatory Session Gate & Repository Map
Before planning, editing, or proposing features:
1. Read this `AGENTS.md`.
2. Read the 4 core files: `Pa-Hire Po/00 - Command Center/00 - Home MOC.md`, `Pa-Hire Po/00 - Command Center/Active State & Progress Ledger.md`, `Pa-Hire Po/01 - Origin & Timeline/Changelog Mirror.md`, and `context.md` — plus **only** task-relevant notes (`02 - Features & Product/`, `03 - Architecture & Systems/`, `05 - Architecture Decision Records (ADRs)/`, `docs/superpowers/`).
3. Open your first reply with: `[Rules Loaded: AGENTS.md | Vault Scanned: <notes read>]`

**Repository Map (Feature-Sliced Boundaries):**
- App & Middleware: `src/app/` (pages + 12 routes in `src/app/api/`), `src/proxy.ts` (page auth, suspension gate & OWASP headers; **excludes `/api/*`**)
- Features (`src/features/<domain>/{components,lib,data}/`): `admin`, `analytics`, `applications`, `auth`, `auto-apply`, `changelog`, `home`, `jobs`, `legal`, `notifications`, `profile`, `resume`, `roles`, `settings`
- Shared & Server: `src/types/`, `src/hooks/` (`useNativeDialog.ts`), `src/lib/` (`desktop/`, `supabase/`, `default-profile.ts`, `storage.ts`, `theme.ts`, `utils.ts`), `src/components/`, `src/server/` (`cache/`, `rate-limit/`, `scrapers/`, `services/`)
- Desktop, DB & Vault: `electron/{config,ipc-handlers,main,preload,launch-dev,open-desktop}.cjs`, `supabase/{schema.sql,migrations/,email-templates/}` (tables: `user_profiles`, `user_jobs`, `tailored_resumes`, `scan_logs`), `Pa-Hire Po/`, `context.md`, `CHANGELOG.md`
- **Verification Commands** (no test runner yet): `npx tsc --noEmit` · `npm run lint` · `npm run build`

## 1. Engineering Mindset, SDD & Verification
Act as a **Senior Software & AI Engineer**: prioritize correctness, security, maintainability, determinism, structured AI outputs, fallback/cost awareness, and surface assumptions/trade-offs up front.
- **Phase A — SDD:** For new features or behavior changes, align with a spec in `Pa-Hire Po/` (or `docs/superpowers/`) — or draft Goal, Non-Goals, I/O, Edge Cases, Acceptance Criteria and map callers/schemas. *(Carve-out: skip drafting a new spec for trivial bug fixes, copy/token edits, or doc syncs.)*
- **Phase B — Verification & TDD (`MUST` / `TARGET`):**
  - **MUST (now):** Run §0 Verification Commands on code changes; run targeted `node --test` or script checks for pure logic in `src/features/*/lib/` when practical.
  - **TARGET (once a test runner exists):** Strict **Red → Green → Refactor** (failing test first → minimal passing code → refactor → full suite).

## 2. Code Discipline (`ponytail` — full mode) & Tooling (`agy-fast`)
Apply `ponytail` unless the user says `normal mode`:
- **Smallest complete change:** Reuse existing helpers/packages; no unrequested abstractions, wrappers, flags, or boilerplate.
- **Never cut:** Trust-boundary validation, data-loss handling, security, accessibility, or explicit spec requirements.
- **No silent debt:** Tag intentional shortcuts with `shortcut: <limit>, <when to upgrade>`.
- **Concise sign-off:** End coding replies with 1–2 lines stating what was skipped/not checked and any remaining risk.
- **Tooling (`agy-fast`):** Prefer `agy-fast` MCP batch tools when enabled; follow the global `agy-fast` plugin rule for routing.

## 3. AI Agent Reliability (Gemini Routes & Coding Agents)
Full 20-section playbook: `Pa-Hire Po/07 - Agent Rules & Guidelines/Playbook - Building Reliable AI Agents.md`. Applies to `/api/resume/*`, future AI features, and coding agents (model-agnostic).
- **Core rule:** Deterministic work → code; ambiguous reasoning → Gemini; mandatory sequence → workflow/graph; iterative work → bounded loop; irreversible action → validation + confirmation + audit.
- **3.1 MUST (enforced now):**
  1. **Code owns exact work:** Scoring math, dates, limits, permissions, and dedup run in TypeScript, never prompts. Start with 1 model call or 1 agent (2–5 narrow tools); never parallelize dependent steps.
  2. **Strict contracts & grounding:** Validate model JSON server-side against an explicit shape, strip/reject unknown fields, and fall back deterministically *(harden legacy `JSON.parse` casts when touching `/api/resume/*`)*. Never invent facts, tool results, or completed actions.
  3. **Safe side effects & bounded loops:** Require server-side auth, idempotency keys, app-layer confirmation (never prompt-only), and audit logs for external/irreversible writes. Bound every loop with iteration/duration/cost caps, measurable stop check, 2-identical-failure stop, and fallback/escalation.
  4. **Separate critique from generation:** Run reviews/evaluators in a fresh context against explicit criteria; never self-grade in the same context.
  5. **Gate integrity (coding agents):** Never weaken, skip, or delete tests, lint rules, or type checks, and never edit gate config (`eslint.config.mjs`, `tsconfig.json`, CI) without approval. Return raw diagnostics (rule, file, line) and escalate after limited retries.
  6. **Observability without leaks:** Log model, fallback path, latency, and stop reason server-side without secrets or PII/resume text; never leak raw upstream error bodies to clients *(sanitize legacy `errText`/`err.message` leaks when touching `/api/resume/*`)*.
- **3.2 TARGET (until test runner + CI exist):** Outcome + trajectory evals, labeled evaluator tests, incident regressions, release gates (`critical 100%`, `overall >= 95%`, `side-effect errors 0`), CI evals, and per-run traces (Playbook §§10–12).

## 4. Civic Career Utility Design System & Tokens
Mirror: `Pa-Hire Po/07 - Agent Rules & Guidelines/Agent Rules - UI Design System & Anti-AI-Slop Mandate.md`. Source: `src/lib/theme.ts` (`ADR-005`).
- **Light Civic (Default):** Canvas `#f3f2ef`, cards `#ffffff` (`border-slate-200/90`), ink `#0f172a` / muted `#475569`, primary `#0a66c2` (hover `#004182`), search banner `#083d77`, high match (`>= 75%`) `emerald-800`/`emerald-50` (`badgeSuccess`, `#057642` ring + `✓`), selected card `bg-[#f8fafc] border-l-[3px] border-l-[#0a66c2]`.
- **Dark Soft Grayscale:** Canvas `#121214`, cards `#18181b` (`border-zinc-800/90`), sub-surface `#202024`, strong/body/muted ink `text-zinc-50` / `text-zinc-100` / `text-zinc-400`, primary btn `bg-zinc-100 text-zinc-950 hover:bg-white`, selected card `bg-[#222227] border-l-[3px] border-l-zinc-300` (board logos keep true brand colors).
- **Typography:** Display `Plus Jakarta Sans` (`--font-display`), Body `Source Sans 3` (`--font-sans`), Scores/Metrics `JetBrains Mono` (`--font-mono tabular-nums`).

## 5. Strict Anti-AI-Slop Bans & Required Build Rules
- **Banned Tells:** `Inter`/`Roboto`/`Arial`/`Geist`/bare `system-ui` as UI voice; purple/indigo gradients, warm cream/sand shortcuts, `#000000` + neon/orange dark themes; identical 3-col grids, fake `01/02/03` steps, `3+` nested borders (use `divide-y`/`border-t`), decorative broadsheet rules, `rounded-3xl` (`rounded-lg` standard, max `rounded-xl` on outer modals); fake metrics/testimonials/UI chrome, `Sparkles`/`Wand2` icons, shouting `font-black uppercase tracking-widest` labels; bouncy easing or `hover:scale-105`.
- **Mandatory Semantics:** Modals MUST use native `<dialog>` via `useNativeDialog.ts` / `showModal()` (`closedby="any"` + pointer light-dismiss fallback, `aria-labelledby`, `returnValue = ''` reset, inner scroll wrapper, `@media print` reset for `#a4-resume-sheet`). Sync `color-scheme: light dark`, `accent-color`, and `scrollbar-color` on `html`/`:root`. Pair status colors with `✓` + text labels.
- **4 Build Rules:** (1) **Structural Variety** (never Hero→3-Cards→CTA); (2) **Token Discipline** (`getThemeTokens(theme)` / CSS vars only); (3) **Responsive Safety** (`overflow-x: clip`, `overflow-wrap: anywhere; min-width: 0`, zero horizontal scroll at `375px+`); (4) **Content Truth** (real copy + `empty`/`loading`/`error` states).

## 6. Resume Studio (`AI`) & Gemini Tailoring
Mirror: `Pa-Hire Po/07 - Agent Rules & Guidelines/Agent Rules - Resume Studio, Profile Media & Supabase Lock.md`.
- **Workspace & Print:** Named **Resume Studio** (`AI` mono badge). Default **A4 (`210×297mm`)** + Letter/Legal/Auto-Fit + 3 density presets synced 1:1 with `@page` CSS (`resume-print.ts`), borderless white `@media print`, **Fit 1 Page** ON by default for fixed pages, read-only print from Edit Mode.
- **ATS Sheet & INP:** `#a4-resume-sheet` exposes Top 7 ATS fonts (`Calibri ★ Best for ATS` #1 default, `Helvetica`, `Arial`, `Garamond`, `Georgia`, `Cambria`, `Times New Roman`) with `font-variant-ligatures: none`. Preserve validated links (`resume-links.ts`, `ResumeLinksEditor.tsx`, PDF/DOCX import), 1–3 col Certifications (`certificationColumns`), and zero-lag INP editing (`draftResume`, `.resume-sheet-containment`, `saveLocalStateDebounced`, `rescoreJobsAsync`).
- **Gemini Key Isolation:** Server `process.env.GEMINI_API_KEY` is restricted strictly to **`session.authUser.isAdmin`** — non-admins use their optional per-request key or local fallback (never expose/auto-bill server key). `POST /api/resume/tailor` enforces `401` (`gemini-3.1-flash-lite` → `gemini-flash-lite-latest` → `gemini-2.5-flash` → `tailorResumeLocally`); `/api/resume/parse` uses `gemini-3.1-flash-lite` → `gemini-flash-lite-latest` → `parseResumeTextToStructured` *(add auth + rate-limiting when hardening `/api/resume/parse`)*.

## 7. Profile Media & Uniform Civic Buttons
- **Media & Compression:** Cover (`10:3`) + overlapping `1:1` avatar (`LinkedInProfileView.tsx`). Client-side canvas JPEG-compress uploads via `compressImageFileToDataUrl()` (`320×320` avatar, `1200×360` cover, `8 MB` cap, `~15–60 KB`) before state/Supabase JSONB; render data-URLs via `<Image unoptimized />` inside `relative overflow-hidden`.
- **Civic Buttons:** Use `getThemeTokens(theme).primaryBtn` / `secondaryBtn` with compact `rounded-lg` sizing and `14px` Lucide icons (exact classes in mirror note).

## 8. Security Boundaries, Supabase Lock & Desktop IPC
- **Supabase, RLS & Service-Role Safety:** Exclusively use Vercel-linked Supabase (`Pa-Hire Po`, ref `muftcprpqnzuzfosvftz`, env-overridable via `NEXT_PUBLIC_SUPABASE_URL` / `SUPABASE_URL`) with RLS on user tables; no project switchers. **Critical:** `session.dbClient` (`src/lib/supabase/session.ts`) uses the service-role client when `SUPABASE_SERVICE_ROLE_KEY` is set (bypassing RLS) — every `session.dbClient` user-table query MUST explicitly scope `.eq('user_id', session.authUser.id)`. Admin derives from `isServerAdminEmail(email) || profileRow?.role === 'admin'` (and Postgres `public.is_admin()`).
- **Middleware, `/api/*` Auth & Clean `/login`:** `src/proxy.ts` enforces GoTrue session, `is_suspended`, and OWASP headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`) on pages, **but excludes `/api/*`** — protected API routes MUST self-enforce `resolveServerSession()` and rate-limiting (`src/server/rate-limit/`). Never expose Supabase URLs, `.env` hints, setup checklists, or passwordless bypasses on `/login` or non-admin views; OAuth uses `oauth-popup.ts` / `pa_hire_po_oauth` with redirect fallback. Diagnostics, `schema.sql`, and `supabase/email-templates/` are Admin-only.
- **Desktop IPC, Scrapers & Uploads:** Keep Electron windows hardened (`contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`) and **default-deny** non-HTTP(S) schemes in `setWindowOpenHandler` (`isSafeExternalUrl`). Keep `/api/resume/parse` uploads bounded (`FREE_TIER_LIMITS`, safe URL normalization) and `src/server/scrapers/` rate-limited, cached, and timeout-bounded (`src/server/{cache,rate-limit}/`).

## 9. Persistent Memory, Dual-Sync & Release Gates
Mirror: `Pa-Hire Po/07 - Agent Rules & Guidelines/Agent Rules - Persistent Memory & Pre-Post-Push Gate.md`.
- **Dual-Sync Set:** §0's 4 core files + `package.json`, `CHANGELOG.md`, `src/features/changelog/data/changelog-data.ts`, `Pa-Hire Po/01 - Origin & Timeline/Project Evolution Timeline (Start to Present).md`, `01 - Origin & Timeline/Session Logs/`, and matching domain/ADR/rule notes. Never store secrets in Obsidian.
- **Pre-Push Gate (before `origin/main`):** Sync the Dual-Sync Set for any release and pass §0 Verification Commands.
- **Post-Push Gate (after Vercel deploy):** Verify `https://pa-hire-po.vercel.app`, record live commit SHA + checks across the Dual-Sync Set, and push one clean `docs(memory)` commit (never recursive).
- **Size Budget (`< 15 KB`):** Keep `AGENTS.md` strictly `< 15 KB` (target `~10–13 KB` for safe headroom) — permanent rules only, zero daily logs.
