# Welfin Platform — UI Kit

A high-fidelity click-through of the Welfin agentic investment-research platform, built on the "Cinematic Precision" dark system. Composes the design-system primitives (`Button`, `Card`, `MetricCard`, `Badge`, `StatusDot`, `Input`, `SegmentedControl`, `Avatar`) — it does not re-implement them.

## Run
Open `index.html`. It loads the compiled `_ds_bundle.js` and the screen files below. You land on a glass **login** over the dawn brand image → "Enter the desk" reveals the app shell. The left nav switches screens live.

## Files
- `Shell.jsx` — fixed sidebar (`SideNav`), sticky glass `TopBar`, and the `Shell` layout wrapper. Exposes `window.Shell / SideNav / TopBar`.
- `ResearchDesk.jsx` — home dashboard: KPI metrics, portfolio telemetry chart (grid-bg + SVG lines), live analyst-activity feed.
- `SignalsFeed.jsx` — dense market-signal table + right-hand signal inspector with confidence sparkbars.
- `Brief.jsx` — analyst-generated research brief: editorial hero, two-column body, sidebar with price target + linked signals.
- `AgentConsole.jsx` — agentic analyst chat with visible tool steps and a working composer (type + Enter/Send to append a turn).

## Notes
- This recreates the screens implied by the attached ROMER "Cinematic Precision" dashboard codebase, re-themed for investment research (Signals, Theses, Briefs, Analysts). It cuts corners on real functionality — charts are illustrative, data is mock.
- `theses` and `portfolios` nav items reuse existing screens as placeholders; replace with real surfaces when designed.
