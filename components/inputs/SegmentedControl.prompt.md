**SegmentedControl** — sunken track, raised active segment. For time-range and scope switches.

```jsx
<SegmentedControl options={['1H','24H','7D']} value={range} onChange={setRange} />
```

Options may be plain strings or `{value,label}` objects.
