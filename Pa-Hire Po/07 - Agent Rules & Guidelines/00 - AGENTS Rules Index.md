---
type: moc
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
  - moc
---

# 00 — AGENTS Rules Index (`AGENTS.md` Obsidian Mirror)

> **Important Repository Invariant:** Root [`AGENTS.md`](file:///d:/Dev/Pa-Hire%20Po/AGENTS.md) **must remain at the repository root** (`d:\Dev\Pa-Hire Po\AGENTS.md`) and strictly **under `15 KB`** (target `~10–13 KB`, well below the `~24 KB` prompt-injection truncation cap) because Next.js 16 and AI coding agents auto-load it on every turn. This `07 - Agent Rules & Guidelines/` folder holds the full-detail Obsidian Second Brain mirrors and playbooks for every section (`§0–§9`).

---

## Domain Rule Notes

1. [[Agent Rules - Workspace Rules (agy-fast & ponytail)]] — Covers `AGENTS.md` **Sections 0–3**: Mandatory Session Gate & Repository Map (`§0`), Senior AI Mindset + SDD + `MUST`/`TARGET` Verification & TDD (`§1`), `ponytail` (full mode) + `agy-fast` (`§2`), and AI Agent Reliability (`§3`).
2. [[Playbook - Building Reliable AI Agents]] — Full 20-section model-agnostic reference playbook (uses *Gemini Neon 4* as a placeholder name, mapped to Pa-Hire Po's Gemini chain in [[ADR-002 - Gemini 3.1 Flash-Lite with Deterministic Local Fallback]]) backing `AGENTS.md` **§3**: architecture selection, tool contracts, graphs, bounded loops, agent teams, skills, memory separation, evals, CI gates, observability, prompt templates, anti-patterns, and production checklist.
3. [[Agent Rules - UI Design System & Anti-AI-Slop Mandate]] — Covers `AGENTS.md` **Sections 4–5**: Civic Career Utility Light & Dark Soft Grayscale palettes (`ADR-005`), `Plus Jakarta Sans` / `Source Sans 3` / `JetBrains Mono` typography, strict Anti-AI-Slop bans, native `<dialog>` overlay rules, and the 4 Required Build Rules.
4. [[Agent Rules - Resume Studio, Profile Media & Supabase Lock]] — Covers `AGENTS.md` **Sections 6–8**: Resume Studio (`AI`), A4/Letter/Legal/Auto sizing, 7 ranked ATS fonts (`Calibri ★ Best for ATS`), dynamic editable links, 1–3 column Certifications grid, zero-lag INP editing, `isAdmin`-gated server Gemini key, LinkedIn profile media canvas compression, uniform Civic buttons, single Vercel Supabase store lock (`muftcprpqnzuzfosvftz`), `src/proxy.ts` middleware, clean `/login`, Admin-only diagnostics, and Electron IPC / scraper / upload boundaries.
5. [[Agent Rules - Persistent Memory & Pre-Post-Push Gate]] — Covers `AGENTS.md` **Next.js 16 Docs Rule**, **§0 First-Read Protocol**, and **§9**: Dual-Sync memory & changelog rules, Pre-Push & Post-Push verification gates, and the `< 15 KB` `AGENTS.md` size budget.

---

## Root `AGENTS.md` Sections at a Glance (`§0–§9`)

| Section | Focus | Obsidian Note |
|---|---|---|
| Header (`next dev`) | Next.js 16 breaking-changes guide (`node_modules/next/dist/docs/`) | [[Agent Rules - Persistent Memory & Pre-Post-Push Gate]] |
| Section 0 | Mandatory Session Gate (`Pa-Hire Po/`), Repository Map & Verification Commands | [[Agent Rules - Workspace Rules (agy-fast & ponytail)]], [[Agent Rules - Persistent Memory & Pre-Post-Push Gate]] |
| Section 1 | Senior AI Mindset, SDD (with trivial-fix carve-out) & Verification / TDD (`MUST` vs `TARGET`) | [[Agent Rules - Workspace Rules (agy-fast & ponytail)]] |
| Section 2 | Code Discipline (`ponytail` — full mode) & Tooling (`agy-fast`) | [[Agent Rules - Workspace Rules (agy-fast & ponytail)]] |
| Section 3 | AI Agent Reliability (`3.1 MUST` & `3.2 TARGET` — Gemini Pipelines & Coding Agents) | [[Agent Rules - Workspace Rules (agy-fast & ponytail)]], [[Playbook - Building Reliable AI Agents]] |
| Section 4 | Civic Career Utility Design System & Tokens (Light Civic & Dark Soft Grayscale) | [[Agent Rules - UI Design System & Anti-AI-Slop Mandate]] |
| Section 5 | Strict Anti-AI-Slop Bans, Native `<dialog>` Semantics & 4 Required Build Rules | [[Agent Rules - UI Design System & Anti-AI-Slop Mandate]] |
| Section 6 | Resume Studio (`AI`), 7 ATS Fonts, Links, Row/Col Grid, Zero-Lag INP & `isAdmin` Gemini Gate | [[Agent Rules - Resume Studio, Profile Media & Supabase Lock]] |
| Section 7 | Profile Media, Canvas Compression & Uniform Civic Buttons | [[Agent Rules - Resume Studio, Profile Media & Supabase Lock]] |
| Section 8 | Security Boundaries, Supabase Lock (`muftcprpqnzuzfosvftz`), `src/proxy.ts` & Desktop IPC | [[Agent Rules - Resume Studio, Profile Media & Supabase Lock]] |
| Section 9 | Persistent Memory, Dual-Sync, Release Gates & `< 15 KB` Size Budget | [[Agent Rules - Persistent Memory & Pre-Post-Push Gate]] |

---

## Related Notes
- [[00 - Home MOC]]
- [[Active State & Progress Ledger]]
- [[Frontmatter Schema & Vault Conventions]]
