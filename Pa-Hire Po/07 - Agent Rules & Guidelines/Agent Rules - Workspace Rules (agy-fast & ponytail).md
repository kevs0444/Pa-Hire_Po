---
type: infra
status: active
priority: p0-now
area: infra
milestone: v1.0.10
commit_ref: "9e74f78"
files:
  - AGENTS.md
updated: 2026-11-30
tags:
  - pahirepo
  - agents-rules
  - session-gate
  - sdd
  - tdd
  - agy-fast
  - ponytail
  - ai-agents
---

# Agent Rules — Engineering Operating Rules (`§0–§3`: Gate, SDD, `ponytail`, `agy-fast` & AI Reliability)

Mirrors **Sections 0–3** of root [`AGENTS.md`](file:///d:/Dev/Pa-Hire%20Po/AGENTS.md), bound to the project's Obsidian Vault at `Pa-Hire Po/`.

---

## 0. Mandatory Session Gate & Repository Map
Before any planning, file edits, or feature proposals:
1. Confirm you have read root `AGENTS.md`.
2. Scan and read the Obsidian Second Brain in `Pa-Hire Po/` (`00 - Home MOC.md`, `Active State & Progress Ledger.md`, `Changelog Mirror.md`, root `context.md`, plus relevant domain/ADR/spec notes).
3. Start your first response with:
   `[Rules Loaded: AGENTS.md | Vault Scanned: <notes read>]`

**Repository Map & Verification Commands:**
- App & Middleware: `src/app/` (pages + 12 routes under `src/app/api/`), `src/proxy.ts` (auth, suspension gate & OWASP headers)
- Features (`src/features/<domain>/{components,lib,data}/`): `admin`, `analytics`, `applications`, `auth`, `auto-apply`, `changelog`, `home`, `jobs`, `legal`, `notifications`, `profile`, `resume`, `roles`, `settings`
- Shared & Server: `src/types/`, `src/hooks/` (`useNativeDialog.ts`), `src/lib/` (`desktop/`, `supabase/`, `default-profile.ts`, `storage.ts`, `theme.ts`, `utils.ts`), `src/components/`, `src/server/` (`cache/`, `rate-limit/`, `scrapers/`, `services/`)
- Desktop, DB & Vault: `electron/{config,ipc-handlers,main,preload,launch-dev,open-desktop}.cjs`, `supabase/{schema.sql,migrations/,email-templates/}` (tables: `user_profiles`, `user_jobs`, `tailored_resumes`, `scan_logs`), `Pa-Hire Po/`, `context.md`, `CHANGELOG.md`
- Checks (no test runner installed yet): `npx tsc --noEmit` · `npm run lint` · `npm run build`

---

## 1. Engineering Mindset, SDD & Verification
Act as a **Senior Software & AI Engineer**:
- Prioritize correctness, security, maintainability, determinism where possible, structured AI outputs, fallback/cost awareness, and surface assumptions, edge cases, and trade-offs before coding.
- **Phase A — SDD (Spec-Driven Development):** For new features or behavior changes, check `Pa-Hire Po/` (and `docs/superpowers/`) for an existing spec first; if missing or outdated, draft Goal, Non-Goals, Inputs/Outputs, Edge Cases, and Acceptance Criteria, then map callers, schemas, and configs. *(Carve-out: for trivial bug fixes, copy/token edits, or doc syncs, skip drafting a new spec and apply the smallest verified change directly.)*
- **Phase B — Verification & TDD (`MUST` / `TARGET`):**
  - **MUST (now):** Verify every code change with `npx tsc --noEmit`, `npm run lint`, and `npm run build`. For pure logic in `src/features/*/lib/`, run targeted checks (e.g. `node --test` or deterministic script checks) covering acceptance criteria and edge cases when practical.
  - **TARGET (once a test runner is installed):** Strict **Red → Green → Refactor** (failing test first → minimum passing code → clean up → re-run full suite).

---

## 2. Code Discipline (`ponytail` — full mode) & Tooling (`agy-fast`)
Apply `ponytail` rules on every task unless the user says `normal mode`:
- **Smallest complete change:** Reuse existing helpers, standard library, or installed packages. No unrequested abstractions, wrappers, flags, or boilerplate.
- **Never cut:** Trust-boundary validation, data-loss error handling, security, accessibility, or anything explicitly requested in the spec.
- **No silent debt:** Tag any intentional shortcut with `shortcut: <limit>, <when to upgrade>`.
- **Concise sign-off:** End every coding reply with 1–2 lines stating what was skipped/not checked and any remaining risk.
- **Tooling (`agy-fast`):** Prefer `agy-fast` MCP batch tools (`batch_search`, `quick_outline`, `apply_edits`, `run_checks`) when enabled; follow the global `agy-fast` plugin rule for exact routing and thresholds.

---

## 3. AI Agent Reliability (Gemini Routes & Coding Agents)
Full 20-section playbook: [[Playbook - Building Reliable AI Agents]]. Applies to `/api/resume/*`, future AI features, and coding agents in this repo (model-agnostic).

**Core rule:** Deterministic work → code; ambiguous reasoning → Gemini; mandatory sequence → workflow/graph; iterative work → bounded loop; irreversible action → validation + confirmation + audit.

### 3.1 MUST (enforced now)
1. **Code owns exact work:** Scoring math, dates, limits, permissions, and dedup run in TypeScript, never in prompts. Start with the smallest architecture (1 model call or 1 agent with 2–5 narrow tools); never parallelize dependent steps.
2. **Strict contracts & grounding:** Validate model JSON outputs server-side against an explicit shape/schema, strip/reject unknown fields, and fall back deterministically on failure *(harden legacy `JSON.parse` casts whenever touching `/api/resume/*`)*. Never invent facts, tool results, or completed actions.
3. **Safe side effects & bounded loops:** Require server-side auth, idempotency keys, app-layer confirmation (never prompt-only), and audit logs for irreversible/external writes. Every retry/agent loop needs iteration, duration, and cost caps, a measurable stop check, stop after 2 identical failures, and escalation/fallback.
4. **Separate critique from generation:** Run reviews/evaluators in a fresh context against explicit criteria; never grade your own output in the same context.
5. **Gate integrity (coding agents):** Never weaken, skip, or delete tests, lint rules, or type checks, and never edit gate config (`eslint.config.mjs`, `tsconfig.json`, CI) without explicit approval. Return raw diagnostics (rule, file, line) and escalate after limited retries.
6. **Observability without leaks:** Log model, fallback path, latency, and stop reason server-side without logging secrets or unredacted PII/resume text, and never leak raw upstream error bodies to clients *(sanitize legacy `errText`/`err.message` leaks when touching `/api/resume/*`)*.

### 3.2 TARGET (roadmap until test runner + CI exist)
- Outcome + trajectory evals, labeled evaluator tests, incident regressions, release gates (`critical 100%`, `overall >= 95%`, `side-effect errors 0`), CI evals, and per-run traces (see [[Playbook - Building Reliable AI Agents]] §§10–12).

---

## Related Notes
- [[00 - AGENTS Rules Index]]
- [[Playbook - Building Reliable AI Agents]]
- [[00 - Home MOC]]
- [[Agent Rules - Persistent Memory & Pre-Post-Push Gate]]
- [[Active State & Progress Ledger]]
- [[Specs & Plans Archive Index]]
