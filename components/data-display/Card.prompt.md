**Card** — the primary data panel. Tonal surface, structural border, 8px radius, optional header divider and top shimmer edge.

```jsx
<Card title="Live telemetry" icon="monitoring" action={<SegmentedControl .../>} shimmer>
  …content…
</Card>
```

Use `shimmer` for high-priority panels, `padded={false}` for tables/lists that manage their own padding.
