// Welfin Platform — Signals feed: market-signal table + inspector.
const { Badge, StatusDot, SegmentedControl, Button, Input, IconButton, Card } = window.WelfinDesignSystem_9eedb6;

const SIGNALS = [
  { id: 'EARNINGS_DRIFT', ticker: 'NVDA', src: 'Earnings call NLP', sev: 'critical', conf: 98, owner: 'Atlas', t: '2m' },
  { id: 'RATE_SHOCK', ticker: 'TLT', src: 'Macro · FOMC', sev: 'critical', conf: 91, owner: 'Meridian', t: '14m' },
  { id: 'INSIDER_CLUSTER', ticker: 'AAPL', src: 'Form 4 filings', sev: 'high', conf: 84, owner: 'Unassigned', t: '38m' },
  { id: 'GUIDANCE_CUT', ticker: 'INTC', src: 'Press release', sev: 'high', conf: 79, owner: 'Vega', t: '1h' },
  { id: 'FLOW_DIVERGENCE', ticker: 'XLE', src: 'Options flow', sev: 'moderate', conf: 62, owner: 'Unassigned', t: '2h' },
  { id: 'SENTIMENT_SHIFT', ticker: 'TSLA', src: 'Social · news', sev: 'moderate', conf: 58, owner: 'Cobalt', t: '3h' },
];
const SEV = { critical: { tone: 'critical', dot: 'critical' }, high: { tone: 'caution', dot: 'caution' }, moderate: { tone: 'active', dot: 'active' } };

function Row({ s, selected, onClick }) {
  const sev = SEV[s.sev];
  return (
    <div onClick={onClick} style={{
      display: 'grid', gridTemplateColumns: '1.1fr 1fr 110px 90px 1fr 80px', alignItems: 'center', gap: 8,
      height: 'var(--row-h)', padding: '0 16px', cursor: 'pointer', position: 'relative',
      borderBottom: '1px solid var(--border-internal)',
      background: selected ? 'var(--space-3)' : 'transparent',
    }}
      onMouseEnter={(e) => { if (!selected) e.currentTarget.style.background = 'var(--space-3)'; }}
      onMouseLeave={(e) => { if (!selected) e.currentTarget.style.background = 'transparent'; }}>
      {selected && <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: 'var(--violet)' }} />}
      <div style={{ fontFamily: 'var(--font-data)', fontSize: 13, color: 'var(--text-primary)' }}>{s.id}</div>
      <div style={{ fontFamily: 'var(--font-data)', fontSize: 13, color: 'var(--text-secondary)' }}>{s.ticker} · {s.src}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><StatusDot status={sev.dot} /><span style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.04em', color: `var(--${sev.dot === 'critical' ? 'red' : sev.dot === 'caution' ? 'amber' : 'cyan'})` }}>{s.sev}</span></div>
      <div style={{ fontFamily: 'var(--font-data)', fontSize: 13, color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums' }}>{s.conf}%</div>
      <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: s.owner === 'Unassigned' ? 'var(--text-muted)' : 'var(--text-secondary)' }}>{s.owner}</div>
      <div style={{ fontFamily: 'var(--font-data)', fontSize: 12, color: 'var(--text-muted)', textAlign: 'right' }}>{s.t}</div>
    </div>
  );
}

function Inspector({ s }) {
  const sev = SEV[s.sev];
  const sevColor = `var(--${sev.dot === 'critical' ? 'red' : sev.dot === 'caution' ? 'amber' : 'cyan'})`;
  return (
    <div style={{ width: 380, flex: 'none', background: 'var(--space-3)', borderLeft: '1px solid var(--border-structural)', display: 'flex', flexDirection: 'column', overflowY: 'auto', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'rgba(255,255,255,0.1)' }} />
      <div style={{ padding: 'var(--space-lg)', borderBottom: '1px solid var(--border-internal)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <StatusDot status={sev.dot} /><span style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', color: sevColor }}>{s.sev}</span>
        </div>
        <h2 style={{ margin: 0, fontFamily: 'var(--font-data)', fontWeight: 520, fontSize: 22, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>{s.id}</h2>
        <p style={{ margin: '6px 0 16px', fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          {s.ticker}: model detected a material move from {s.src.toLowerCase()} exceeding the desk's confidence threshold.
        </p>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="primary" full>Open thesis</Button>
          <Button variant="secondary">Assign</Button>
        </div>
      </div>
      <div style={{ padding: 'var(--space-lg)', display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
        <Card title="Signal confidence" shimmer>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 520, fontSize: 40, letterSpacing: '-0.04em', color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums' }}>{s.conf}%</span>
            <span style={{ fontFamily: 'var(--font-data)', fontSize: 13, color: sevColor }}>▲ +12 pts</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 44, marginTop: 14 }}>
            {[20,25,22,30,28,35,40,68,84,98].map((h, i) => (
              <div key={i} style={{ flex: 1, height: `${h}%`, background: i > 6 ? sevColor : 'var(--outline-variant)', opacity: i > 6 ? 0.9 : 0.6, borderRadius: 1 }} />
            ))}
          </div>
        </Card>
        <Card title="Context">
          <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr', rowGap: 8, fontFamily: 'var(--font-data)', fontSize: 13 }}>
            <span style={{ color: 'var(--text-muted)' }}>Ticker</span><span style={{ color: 'var(--text-primary)', textAlign: 'right' }}>{s.ticker}</span>
            <span style={{ color: 'var(--text-muted)' }}>Source</span><span style={{ color: 'var(--text-primary)', textAlign: 'right' }}>{s.src}</span>
            <span style={{ color: 'var(--text-muted)' }}>Analyst</span><span style={{ color: 'var(--text-primary)', textAlign: 'right' }}>{s.owner}</span>
            <span style={{ color: 'var(--text-muted)' }}>Detected</span><span style={{ color: 'var(--text-primary)', textAlign: 'right' }}>{s.t} ago</span>
          </div>
        </Card>
      </div>
    </div>
  );
}

function SignalsFeed() {
  const [sel, setSel] = React.useState(0);
  const [scope, setScope] = React.useState('all');
  return (
    <>
      <TopBar right={<span style={{ fontFamily: 'var(--font-data)', fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}><span className="material-symbols-outlined" style={{ fontSize: 16 }}>refresh</span>12s ago</span>} />
      <div style={{ padding: '20px var(--gutter)', borderBottom: '1px solid var(--border-internal)' }}>
        <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 520, fontSize: 'var(--h1-size)', letterSpacing: 'var(--h1-track)', color: 'var(--text-primary)' }}>Signals</h1>
        <p style={{ margin: '6px 0 0', fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text-muted)' }}>Scattered market inputs, normalized into one operating layer</p>
      </div>
      <div style={{ padding: '8px var(--gutter)', borderBottom: '1px solid var(--border-internal)', background: 'var(--space-2)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <Input icon="search" placeholder="Filter signals…" style={{ width: 240, height: 28 }} />
        <Button variant="secondary" size="sm" icon="filter_list">Severity</Button>
        <div style={{ marginLeft: 'auto' }}>
          <SegmentedControl options={[{value:'all',label:'All'},{value:'mine',label:'My Desk'},{value:'crit',label:'Critical'}]} value={scope} onChange={setScope} />
        </div>
      </div>
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr 110px 90px 1fr 80px', gap: 8, padding: '10px 16px', borderBottom: '1px solid var(--border-internal)', background: 'var(--space-1)', fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            <div>Signal</div><div>Ticker · Source</div><div>Severity</div><div>Conf.</div><div>Analyst</div><div style={{ textAlign: 'right' }}>Updated</div>
          </div>
          {SIGNALS.map((s, i) => <Row key={s.id} s={s} selected={i === sel} onClick={() => setSel(i)} />)}
        </div>
        <Inspector s={SIGNALS[sel]} />
      </div>
    </>
  );
}

window.SignalsFeed = SignalsFeed;
