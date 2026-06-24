// Welfin Platform — Research Desk (home dashboard).
const { MetricCard, Card, StatusDot, Badge, SegmentedControl, Avatar, Button } = window.WelfinDesignSystem_9eedb6;

function TelemetryChart() {
  return (
    <div className="welfin-grid-bg" style={{ position: 'relative', flex: 1, minHeight: 0, padding: 'var(--space-md)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.18, pointerEvents: 'none', background: 'radial-gradient(circle at 50% 60%, rgba(94,107,255,0.35) 0%, transparent 70%)' }} />
      <div style={{ position: 'absolute', left: 16, top: 16, bottom: 36, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontFamily: 'var(--font-data)', fontSize: 10, color: 'var(--outline-variant)' }}>
        <span>$5.0B</span><span>$4.8B</span><span>$4.6B</span><span>$4.4B</span>
      </div>
      <div style={{ position: 'relative', height: '78%', marginLeft: 36 }}>
        <svg viewBox="0 0 400 120" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <defs>
            <linearGradient id="fill1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#50d8e9" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#50d8e9" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,95 C40,88 70,70 110,74 C150,78 175,48 215,52 C255,56 285,28 325,34 C355,38 380,22 400,18 L400,120 L0,120 Z" fill="url(#fill1)" />
          <path d="M0,95 C40,88 70,70 110,74 C150,78 175,48 215,52 C255,56 285,28 325,34 C355,38 380,22 400,18" fill="none" stroke="#50d8e9" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <path d="M0,105 C40,100 70,96 110,92 C150,88 175,82 215,80 C255,78 285,62 325,66 C355,69 380,54 400,50" fill="none" stroke="#7a85ff" strokeWidth="1.5" opacity="0.7" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div style={{ marginLeft: 36, marginTop: 8, paddingTop: 6, borderTop: '1px solid var(--border-internal)', display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-data)', fontSize: 10, color: 'var(--outline-variant)' }}>
        <span>09:30</span><span>11:00</span><span>12:30</span><span>14:00</span><span>15:30</span><span>16:00</span>
      </div>
    </div>
  );
}

const AGENTS = [
  { name: 'Atlas', task: 'Re-rated NVDA after earnings call transcript', time: '2m', status: 'active' },
  { name: 'Meridian', task: 'Flagged duration risk across rates sleeve', time: '11m', status: 'caution' },
  { name: 'Vega', task: 'Drafted weekly semis sector brief', time: '38m', status: 'active' },
  { name: 'Cobalt', task: 'Backtested mean-reversion on TLT', time: '1h', status: 'idle' },
];

function ResearchDesk() {
  const [range, setRange] = React.useState('24H');
  return (
    <>
      <TopBar right={<Badge tone="active">Markets open</Badge>} />
      <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--gutter)', display: 'flex', flexDirection: 'column', gap: 'var(--gutter)' }}>
        <div>
          <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 520, fontSize: 'var(--h1-size)', letterSpacing: 'var(--h1-track)', color: 'var(--text-primary)' }}>Research desk</h1>
          <p style={{ margin: '6px 0 0', fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--text-secondary)' }}>Your autonomous analysts, briefing in real time</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--gutter)' }}>
          <MetricCard label="Net AUM" value="$4.82B" delta="▲ +1.4% today" deltaTone="positive" status="active" />
          <MetricCard label="Conviction" value="78" delta="weighted signal score" deltaTone="neutral" status="active" />
          <MetricCard label="Open theses" value="12" delta="3 need your review" deltaTone="caution" status="caution" />
          <MetricCard label="Risk flags" value="2" delta="1 critical · rates" deltaTone="negative" status="critical" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--gutter)', flex: 1, minHeight: 320 }}>
          <Card title="Portfolio telemetry" icon="monitoring" padded={false} shimmer
            action={<SegmentedControl options={['1H','24H','7D','30D']} value={range} onChange={setRange} />}
            style={{ display: 'flex', flexDirection: 'column' }}>
            <TelemetryChart />
          </Card>

          <Card title="Analyst activity" icon="smart_toy" padded={false}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {AGENTS.map((a, i) => (
                <div key={a.name} style={{ display: 'flex', gap: 10, padding: '12px 16px', borderBottom: i < AGENTS.length - 1 ? '1px solid var(--border-internal)' : 'none' }}>
                  <Avatar agent name={a.name} size={28} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontFamily: 'var(--font-data)', fontSize: 12, color: 'var(--text-primary)' }}>{a.name}</span>
                      <StatusDot status={a.status} size={5} />
                      <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-data)', fontSize: 11, color: 'var(--text-meta)' }}>{a.time}</span>
                    </div>
                    <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--text-secondary)', marginTop: 3, lineHeight: 1.4 }}>{a.task}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}

window.ResearchDesk = ResearchDesk;
