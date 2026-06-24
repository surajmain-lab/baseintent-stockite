**Button** — the primary action control; `primary` is the only place the solid violet accent appears, so use one per view.

```jsx
<Button variant="primary" icon="bolt">Launch terminal</Button>
<Button variant="secondary">Route to owner</Button>
<Button variant="ghost" size="sm">View all</Button>
```

Variants: `primary` (solid violet), `secondary` (1px structural border), `ghost` (text only), `danger` (red text, bordered). Sizes `sm` (26px) / `md` (32px). Pass `icon` / `iconRight` (Material Symbols names) and `full` to stretch.
