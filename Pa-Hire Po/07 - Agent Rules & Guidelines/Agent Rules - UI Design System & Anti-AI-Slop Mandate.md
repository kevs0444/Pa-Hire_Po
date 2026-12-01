---
type: design-system
status: active
priority: p0-now
area: product
milestone: v1.0.10
commit_ref: "9e74f78"
files:
  - AGENTS.md
  - src/app/globals.css
  - src/lib/theme.ts
  - src/app/layout.tsx
  - src/hooks/useNativeDialog.ts
updated: 2026-11-30
tags:
  - pahirepo
  - agents-rules
  - design-system
  - anti-ai-slop
---

# Agent Rules — UI Design System & Anti-AI-Slop Mandate

Mirrors **Sections 4–5** of root [`AGENTS.md`](file:///d:/Dev/Pa-Hire%20Po/AGENTS.md). Every UI contribution to **Pa-Hire Po** MUST follow the **Civic Career Utility** design system (inspired by LinkedIn and JobStreet) and strictly avoid generic "AI slop" patterns.

---

## 4. Civic Career Utility Design System & Tokens
- **Aesthetic:** *Civic Career Utility* — calm, high-contrast, scannable utilitarian interface built for fast job evaluation and resume editing. Source of truth: `src/lib/theme.ts`.
- **Light Civic (Default Theme):**
  - Canvas (`--background`): `#f3f2ef` (`bg-[#f3f2ef]`)
  - Surface / Cards: `#ffffff` (`bg-white`, `border-slate-200/90`)
  - Primary Ink (`--foreground`): `#0f172a` (`text-slate-900`)
  - Muted Ink: `#475569` (`text-slate-600`)
  - Primary Accent (`--accent-light`): `#0a66c2` (LinkedIn civic blue; hover `#004182`) · Search Banner: `#083d77`
  - Positive / High Match (`>= 75%`): `emerald-800` / `emerald-50` (`badgeSuccess` in `theme.ts`, `#057642` ring accent in `MatchScoreRing.tsx` with explicit `✓` prefix)
  - Active Signature: `bg-[#f8fafc] border-l-[3px] border-l-[#0a66c2]` on the selected job card.
- **Dark Soft Grayscale Theme (`src/lib/theme.ts` / [[ADR-005 - Soft Grayscale Dark Mode Replacing Blue Dark Slate]]):**
  - Canvas: `#121214` (`bg-[#121214]`)
  - Surface / Cards: `#18181b` (`bg-[#18181b]`, `border-zinc-800/90`) and Sub-surface `#202024` (`bg-[#202024]`, `border-zinc-800/80`)
  - Strong / Body / Muted Ink: `text-zinc-50` / `#f4f4f5` (`text-zinc-100`) / `#a1a1aa` (`text-zinc-400`)
  - Primary Action / Active Signature: high-contrast monochrome `bg-zinc-100 text-zinc-950 hover:bg-white` (`primaryBtn`), `border-l-[3px] border-l-zinc-300 bg-[#222227]` on the selected job card (keeping external board logos in true brand colors).

### 4.1 Typography Pairing
- **Display / Headings:** `Plus Jakarta Sans` (`--font-display`)
- **Body / Dense Job Text:** `Source Sans 3` (`--font-sans`)
- **Tabular Scores & Code Metrics:** `JetBrains Mono` (`--font-mono font-mono tabular-nums`)
- **Banned Voice Fonts:** Do NOT reintroduce `Inter`, `Roboto`, `Arial`, stock `Geist`, or generic `system-ui` as brand typography.

## 5. Strict Anti-AI-Slop Bans & Required Build Rules
1. **Typography Tells:** No `Inter`, `Roboto`, `Arial`, stock `Geist`, or bare `system-ui` as primary brand voice.
2. **Color & Gradient Tells:** No purple-on-white or purple-to-indigo gradients; no default warm cream/sand backgrounds; no near-black + single acid-green/lime accent dark themes (`#000000` canvas with `#f97316` or acid-neon glow).
3. **Layout & Card Tells:** No identical 3-column card grids without functional variation; no fake `01/02/03` step markers with no sequential dependency; no nested card-in-card soup (`3+` nested borders; use `divide-y` or `border-t` hairlines instead); no decorative broadsheet hairlines or zero-radius boxes. Standard UI radius is `rounded-lg` (max `rounded-xl` on outer modal shells); NEVER use `rounded-3xl`.
4. **UI Chrome & Fake Data Tells:** No invented metrics, fake case-study counts, phantom testimonials, or re-drawn UI chrome. NEVER import `Sparkles` or `Wand2` from `lucide-react`; avoid shouting `font-black uppercase tracking-widest` micro-labels.
5. **Motion Tells:** No bouncy/elastic easing, random hover-scale transforms (`hover:scale-105`), or scattered micro-animations without a clear interaction purpose.
6. **Non-semantic Overlays & Color-Only State:**
   - All modals MUST use native `<dialog>` via `src/hooks/useNativeDialog.ts` / `showModal()` (`closedby="any"` with pointer light-dismiss fallback, `aria-labelledby`, `dialog.returnValue = ''` reset, inner scroll/flex wrapper so `display` is never set unconditionally on `<dialog>`, and `@media print` resets for `#a4-resume-sheet`).
   - Root `html` / `:root` MUST declare `color-scheme: light dark`, `accent-color`, and `scrollbar-color`, synced with the Light/Dark theme switcher.
   - Never rely on color alone for match tiers or fit status — pair colors with `✓` iconography and explicit text labels.

### 5.1 4 Required Build Rules
1. **Structural Variety:** Do not use `Hero -> 3-Feature Cards -> CTA -> Footer`; use product-fit structures (discovery stream + detail reading pane on `/jobs`, ledger on `/applications`, physical A4 sheet in Resume Studio).
2. **Token Discipline:** No inline color or font-size values bypassing design tokens (`getThemeTokens`, `--background`, `--foreground`).
3. **Responsive Safety:** `overflow-x: clip` on `html/body` (never `hidden`); display headers wrap cleanly (`overflow-wrap: anywhere; min-width: 0`); zero horizontal scroll at `375px+`.
4. **Content Truth:** Real copy, real layout pacing, and functional states (`empty`, `loading`, `error`) rather than lorem ipsum or fake statistics.

---

## Related Notes
- [[00 - AGENTS Rules Index]]
- [[Design - Civic Career Utility & Theme Tokens]]
- [[Design - Anti-AI-Slop Rules & Accessibility]]
- [[Design - Ruthless UI Architect & Anti-AI-Slop Rules]]
- [[ADR-003 - Native HTML Dialog Over Div Overlays]]
