---
name: welfin-design
description: Use this skill to generate well-branded interfaces and assets for Welfin (an agentic AI investment-research platform), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick orientation
- **Brand:** Welfin — autonomous AI analysts that research markets and brief you like a Wall Street desk. Voice is "quiet command": authoritative, terse, numbers-first, no emoji.
- **Theme:** "Cinematic Precision" — a dark Deep-Space cockpit. Hierarchy from subtle hex shifts, not shadow. One violet interactive accent; cyan/amber/red only for status.
- **Foundations:** `styles.css` → `tokens/*` (colors, typography with Manrope-520 display + Inter, spacing, effects). Link `styles.css` and use the CSS custom properties.
- **Components:** React primitives under `components/` on `window.WelfinDesignSystem_9eedb6` (Button, IconButton, Input, SegmentedControl, Card, MetricCard, Badge, StatusDot, Avatar).
- **UI kit:** `ui_kits/platform/` — full platform recreation (desk, signals, brief, analyst console) you can lift screens or patterns from.
- **Assets:** `assets/welfin-mark.svg`, `assets/landscape-dawn.webp`.
- **Icons:** Material Symbols Outlined (Google Fonts CDN).
