---
type: architecture
status: active
priority: p0-now
area: resume-ai
milestone: v1.0.10
commit_ref: "9e74f78"
files:
  - AGENTS.md
  - src/features/resume/components/A4ResumePreview.tsx
  - src/features/resume/lib/resume-links.ts
  - src/features/profile/components/LinkedInProfileView.tsx
  - src/features/profile/lib/image-upload.ts
  - src/lib/supabase/oauth-popup.ts
  - src/proxy.ts
  - electron/main.cjs
updated: 2026-11-30
tags:
  - pahirepo
  - agents-rules
  - resume-studio
  - profile-media
  - supabase
  - security
---

# Agent Rules — Resume Studio, Profile Media & Security Boundaries

Mirrors **Sections 6–8** of root [`AGENTS.md`](file:///d:/Dev/Pa-Hire%20Po/AGENTS.md).

---

## 6. Resume Studio (`AI`) & Gemini Tailoring
- **Naming & Branding:** Workspace and tab are named **Resume Studio** with a compact **`AI`** badge (`font-mono uppercase`).
- **Paper Sizing, 1:1 Print Physics & Borderless Print:** Page size defaults to **A4 (`210 × 297 mm`)** and supports `A4`, `US Letter`, `US Legal`, and `Dynamic Auto-Fit`, plus density presets (`Compact`, `Standard`, `Comfortable`), synchronized **1:1** with `@page` print CSS (`resume-print.ts`) and `#a4-resume-sheet` (including pure white borderless `@media print` resets on `html, body` and `#a4-resume-sheet`, `Fit 1 Page` ON by default for fixed page sizes, and automatic clean read-only rendering when printing from Edit Mode).
- **Top 7 AI-ATS & Researcher Font Selector (`★ Best for ATS`):** `Calibri ★ Best for ATS (#1 Default)`, `Helvetica (#2 Tech & Eng ATS)`, `Arial (#3 Universal Legacy ATS)`, `Garamond (#4 Researcher 1-Page)`, `Georgia (#5 Screen & ATS Serif)`, `Cambria (#6 Executive Word ATS)`, and `Times New Roman (#7 Classic Academic)`, with `font-variant-ligatures: none` enforced on preview and print.
- **Dynamic Editable, Reorderable & Deletable Resume Links (`resume-links.ts`, `ResumeLinksEditor.tsx`):** Header links (`LinkedIn`, `GitHub`, `Portfolio`, custom links via `headerLinks?: ResumeHeaderLink[]`, `hideHeaderLinks`), project URLs, and certification URLs support independent Display Text + Target URL (`https://...`) editing, blur-deferred URL validation (`✓ Valid Link` / `✓ Auto-linked`), `↑`/`↓` reordering, per-link deletion, **Remove / Restore Links Section**, and automatic PDF `/URI` + `.docx` hyperlink extraction on import.
- **Dynamic Certifications Row & Column Grid (`certificationColumns?: 1 | 2 | 3`):** Supports adding full rows (`+ Add Row`), adding/removing columns (`+ Add Column` / `- Col` across 1–3 ATS-safe columns with `minmax(0, 1fr)` track sizing), adding individual certifications, and reordering entries with synchronized `certificationUrls`.
- **Zero-Lag INP Editing:** Isolated local draft state (`draftResume` with `320ms` debounced parent sync in `A4ResumePreview.tsx`), CSS layout/paint containment (`.resume-sheet-containment`), debounced local persistence (`saveLocalStateDebounced`), and yielding job rescoring (`rescoreJobsAsync`).
- **Gemini Key Isolation:** Server-side `process.env.GEMINI_API_KEY` is restricted strictly to **`session.authUser.isAdmin`** — standard non-admin users use their optional per-request key or deterministic local fallback (never expose or auto-bill the server key). `POST /api/resume/tailor` enforces `401` (`gemini-3.1-flash-lite` → `gemini-flash-lite-latest` → `gemini-2.5-flash` → `tailorResumeLocally`); `/api/resume/parse` uses `gemini-3.1-flash-lite` → `gemini-flash-lite-latest` → `parseResumeTextToStructured` *(add auth + rate-limiting when hardening `/api/resume/parse`)*.

## 7. Profile Media & Uniform Civic Buttons
- **Hero Banner & Profile Avatar Geometry (`LinkedInProfileView.tsx`):**
  - Cover Banner: `10:3` widescreen (`h-32 sm:h-36 rounded-t`), `#1e293b` Light / `bg-slate-900` Dark fallback, `bg-slate-950/20` bottom scrim when custom cover imagery is present, top-left **`Add Cover Photo` / `Change Cover`** trigger (`ImagePlus`).
  - Profile Photo: `1:1` circular avatar (`h-24 w-24 rounded-full border-4 object-cover`) overlapping the banner baseline (`-mt-12 relative z-10`), white (Light) or `#111827` (Dark) cutout ring, Civic monogram initials fallback (`{initials}`), bottom-right circular `Camera` trigger (`h-7 w-7 rounded-full border`).
- **Client-Side Canvas Compression (`src/features/profile/lib/image-upload.ts`):**
  - Profile photos (`320×320`) and cover banners (`1200×360`) MUST be center-cropped and JPEG-compressed client-side via `compressImageFileToDataUrl()` (`8 MB` upload cap, `~15–60 KB` output) before updating state or syncing to `user_profiles.profile_data` JSONB.
  - Render user/local data-URL imagery with Next.js `<Image unoptimized ... />` inside explicit `relative overflow-hidden` containers.
- **Uniform Civic Action Buttons:** Toolbar/profile actions share `inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors` with a `14px` (`h-3.5 w-3.5`) `lucide-react` icon prefix, using `getThemeTokens(theme).secondaryBtn` or `primaryBtn`.

## 8. Security Boundaries, Supabase Lock & Desktop IPC
- **Single Backend Store, RLS & Service-Role Safety:** Exclusively use the Vercel-integrated Supabase project (`Pa-Hire Po`, ref `muftcprpqnzuzfosvftz`, env-overridable via `NEXT_PUBLIC_SUPABASE_URL` / `SUPABASE_URL`) with RLS on all user tables; no project switchers. **Critical:** `session.dbClient` (`src/lib/supabase/session.ts`) uses the service-role client when `SUPABASE_SERVICE_ROLE_KEY` is configured (bypassing RLS) — every `session.dbClient` user-table query MUST explicitly scope `.eq('user_id', session.authUser.id)`. Admin derives from `isServerAdminEmail(email) || profileRow?.role === 'admin'` (and Postgres `public.is_admin()`).
- **Middleware, `/api/*` Auth & Clean Public `/login`:** `src/proxy.ts` enforces GoTrue session, `is_suspended`, and OWASP headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`) on pages, **but excludes `/api/*`** — every protected API route MUST self-enforce `resolveServerSession()` and rate-limiting (`src/server/rate-limit/`). Never render Supabase setup checklists, project URLs, `.env` references, storage diagnostics, or passwordless Admin bypass buttons on `/login` or non-admin views. Social OAuth (`signInWithOAuth` & `linkIdentity`) uses the centered `520×680` always-on-top popout (`oauth-popup.ts`, `/auth/callback?popup=1`, Electron `pa_hire_po_oauth`) with automatic full-page redirect fallback.
- **Admin-Only Supabase Settings (`AdminDashboardView.tsx`, `AdminSupabaseSetupDialog.tsx`):** Connection health checks, `Copy schema.sql`, `.env` configuration, `GET /api/supabase/setup` diagnostics, and branded **Auth Email Templates** (`supabase/email-templates/`) belong strictly inside the **Admin Control Center**.
- **Desktop IPC, Uploads & Scrapers:** Keep Electron `BrowserWindow` hardened (`contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`) and **default-deny** non-HTTP(S) schemes in `setWindowOpenHandler` (`isSafeExternalUrl`). Keep `/api/resume/parse` uploads bounded (`FREE_TIER_LIMITS`, safe URL normalization) and `src/server/scrapers/` rate-limited, cached, and timeout-bounded (`src/server/{cache,rate-limit}/`).

---

## Related Notes
- [[00 - AGENTS Rules Index]]
- [[Feature - Resume Studio AI & ATS Printing]]
- [[Feature - LinkedIn Profile Media & 2-Way Resume Sync]]
- [[ADR-001 - Lock Single Vercel Supabase Store]]
- [[ADR-004 - Client-Side Canvas Compression for Profile Media]]
