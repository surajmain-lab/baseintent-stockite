# Welfin Design System

**Welfin** is an agentic AI investment-research platform: a desk of autonomous analysts that research markets, surface signals, and brief you continuously — like a Wall Street team available on demand. The product surface is a dense, calm operations console where theses, signals, portfolio telemetry, and analyst briefs converge into a single operating layer.

This design system, **"Cinematic Precision,"** is engineered for high-stakes financial decision-making. It evokes *quiet command*: an authoritative, understated cockpit where data emerges from a dark canvas through thin lines and precise typography. The feeling is absolute control and clarity — quietly futuristic, rewarding close inspection without overwhelming the periphery.

## Sources

- **Codebase** (read-only, mounted): `stitch_romer_saas_dashboard (1)/stitch_romer_saas_dashboard/` — a Stitch-generated SaaS dashboard ("ROMER Operations") that carries the *Cinematic Precision* theme. Screens: `romer_command_dashboard`, `romer_signals_feed`, `romer_approvals_queue`, `romer_executive_reports`, `romer_workspace_settings` (each a `code.html` + `screen.png`), plus the theme spec at `cinematic_precision/DESIGN.md`. We re-themed these generic operations screens for investment research.
- **`uploads/Image 11 (1).markdown`** — the canonical "Cinematic Precision" brand/style spec (colors, type, spacing, elevation, component rules). Mirrored into the tokens here.
- **`uploads/logo-icon.svg`** → `assets/welfin-mark.svg` — the Welfin mark (a dawn arc over a peak).
- **`uploads/landscape-bg.webp`** → `assets/landscape-dawn.webp` — warm dawn-mountain brand image.

> No Figma file or live product was provided; UI kits recreate the screens implied by the codebase, not a separate spec.

---

## Content Fundamentals

**Voice: quiet command.** Authoritative, terse, never hyped. Welfin speaks like a trusted senior analyst — confident, specific, and economical.

- **Person.** Address the user as *you* ("Brief me", "Your desk is waiting", "3 need your review"). The system and its analysts act in the first person sparingly ("I've drafted a full brief…", "On it").
- **Casing.** Sentence case for headings and prose ("Research desk", "Portfolio telemetry"). **UPPERCASE with wide tracking** is reserved for labels, nav items, table headers, and badges ("SIGNAL CONFIDENCE", "CRITICAL"). Signal IDs and tickers use `SCREAMING_SNAKE_CASE` / tickers in mono.
- **Numbers carry the message.** Lead with the figure, qualify briefly: "$4.82B · ▲ +1.4% today", "Conviction 84 / 100", "12 open theses · 3 need your review". Always tabular figures.
- **Tone examples.** "Scattered market inputs, normalized into one operating layer." · "Your autonomous analysts, briefing in real time." · "Short answer: yes, but the reason has shifted." Hedge honestly, state risks plainly ("single-customer concentration remains the tail risk").
- **No emoji.** Status is communicated with the 6px dot system and directional triangles (▲ ▼), never emoji. Iconography is Material Symbols, used quietly.
- **Vibe.** Premium cockpit / high-end watch. Dense but unhurried. Every element earns its place; whitespace and restraint do the work.

---

## Visual Foundations

**Color.** A "Deep Space" spectrum. Hierarchy comes from *subtle hex shifts* (`--space-0` `#070708` → `--space-7` `#353436`), never heavy shadow. The single interactive accent is **violet** (`--violet` `#5e6bff`) — used for primary buttons, focus, and active rails, sparingly. Status/data uses **cyan** (`#50d8e9`, active/positive), **amber** (`#e0731d`, caution), and **red** (`#ffb4ab`, critical). These are the only bright pixels on screen. Imagery (the dawn landscape) is warm pink/orange/violet — an intentional, optimistic counterpoint to the cold dark UI, reserved for marketing, login, and empty states.

**Type.** **Manrope** for display (headings), locked to the signature **520 optical weight** with tight negative tracking (−0.02 to −0.05em) for the cinematic, high-density look. **Inter** for body and for `mono-data` (tabular figures) so numeric columns align. Sizes: H1 48 / H2 32 / H3 24 / H4 18; body 16 & 14; label 12 uppercase; data 13.

**Spacing & layout.** 4px base rhythm. A *spacious* outer grid (20px gutter, 32px safe margin) with *tight* internal component padding (8–12px) — spacious precision. 12-column desktop. Large section breaks favor 40/64px. Rows are dense: 40px (or 32px tight).

**Shape.** Soft-mechanical — tight, professional, never playful. 2px chips, **4px** buttons/inputs/default, **8px** cards/panels, 12px large surfaces.

**Elevation & depth.** *Tonal*, not shadowed: higher elevation = lighter hex (a modal at `#191a1c` over a `#070708` canvas). Dividers are 1px `#1b1c1e`; structural borders 1px `#232426`. High-priority cards get a **1px top "shimmer"** (inset white 10%) simulating a light edge. Floating overlays use **glassmorphism**: 20px blur over the panel color at ~80% opacity. The only heavy drop-shadow is on sticky action bars over scroll.

**Backgrounds.** Mostly flat dark surfaces. Telemetry/hero canvases use a 40px technical **grid pattern** (`--grid-line`) with a soft radial violet glow. No gradient-heavy backgrounds in-app; warm photographic imagery only at the brand edges.

**Borders & cards.** A card = tonal surface (`--surface-card` `#101112`) + 1px structural border + 8px radius, often with the shimmer edge and a 1px header divider separating title from content.

**Status & data viz.** 6px circular dots with a soft colored glow are the canonical status primitive — and the brightest thing on screen. Charts are thin 1.5–2px strokes (cyan primary, violet secondary) over the grid, with faint area fills. KPIs pair a large Manrope 520 value with a mono delta line.

**Motion.** Restrained. 150ms ease transitions. Hover = a slight tonal *depth* shift (background to a lighter `--space-` layer), not a color change — tactile but grounded. Active/press = settle into a raised segment. Focus = 1px violet border + 2px outer glow at 20%. A slow opacity *pulse* marks live signals. No bounces, no decorative loops.

---

## Iconography

- **System:** [Material Symbols Outlined](https://fonts.google.com/icons) (Google), matching the codebase exactly. Loaded from Google Fonts CDN. Default weight 400, optical size 24; `FILL 1` marks active/selected items. Typical sizes 14–20px inline.
- **Usage:** quiet and functional — nav (`space_dashboard`, `sensors`, `target`, `description`, `smart_toy`, `account_balance`), actions (`bolt`, `filter_list`, `notifications`, `tune`, `refresh`, `arrow_upward`), and inline context (`monitoring`, `query_stats`, `calculate`). Agents use `smart_toy`.
- **No emoji.** Directional movement uses ▲/▼ triangles in the data font. Status uses the `StatusDot` primitive, not glyphs.
- **Logo/brand:** `assets/welfin-mark.svg` (single-color, fills via `currentColor`/white) — a dawn arc over a peak. Pair with the Manrope 520 "Welfin" wordmark.
- **Substitution flag:** No bespoke icon set was provided, so Material Symbols (the codebase's own choice) is the system — not a substitution.

---

## Index / Manifest

**Root**
- `styles.css` — global entry point (import manifest only). Consumers link this one file.
- `readme.md` — this guide. · `SKILL.md` — Agent-Skill wrapper.

**`tokens/`** — `fonts.css` (Manrope + Inter), `colors.css`, `typography.css`, `spacing.css`, `effects.css`. ~105 custom properties: base + semantic aliases.

**`assets/`** — `welfin-mark.svg`, `landscape-dawn.webp`.

**`components/`** (namespace `window.WelfinDesignSystem_9eedb6`)
- `buttons/` — `Button`, `IconButton`
- `inputs/` — `Input`, `SegmentedControl`
- `data-display/` — `Card`, `MetricCard`, `Badge`, `StatusDot`, `Avatar`

**`guidelines/`** — foundation specimen cards (Colors, Type, Spacing, Brand) shown in the Design System tab.

**`ui_kits/platform/`** — the Welfin platform recreation: `index.html` (interactive login → shell), `Shell.jsx`, `ResearchDesk.jsx`, `SignalsFeed.jsx`, `Brief.jsx`, `AgentConsole.jsx`, `README.md`.
