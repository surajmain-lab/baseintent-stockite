// Welfin Platform — Research Brief (analyst-generated reading view).
const { Badge, StatusDot, Avatar, Button, Card, MetricCard } = window.WelfinDesignSystem_9eedb6;

function Brief() {
  return (
    <>
      <TopBar right={<><Button variant="ghost" size="sm" icon="share">Share</Button><Button variant="secondary" size="sm" icon="bookmark">Save</Button></>} />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Hero */}
        <div style={{ borderBottom: '1px solid var(--border-internal)', padding: '32px var(--gutter)', maxWidth: 1080, margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <Badge tone="accent">Equity research</Badge>
            <Badge tone="active">Conviction 84</Badge>
            <span style={{ fontFamily: 'var(--font-data)', fontSize: 12, color: 'var(--text-muted)' }}>BRIEF-2049 · generated 6m ago</span>
          </div>
          <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 520, fontSize: 44, letterSpacing: '-0.04em', lineHeight: 1.1, color: 'var(--text-primary)', maxWidth: 760 }}>
            NVIDIA: post-earnings re-rating holds, but supply is now the only story that matters
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 20 }}>
            <Avatar agent name="Atlas" size={32} />
            <div>
              <div style={{ fontFamily: 'var(--font-data)', fontSize: 13, color: 'var(--text-primary)' }}>Atlas · Semiconductors analyst</div>
              <div style={{ fontFamily: 'var(--font-data)', fontSize: 11, color: 'var(--text-meta)' }}>Reviewed 14 sources · 3 filings · 1 earnings transcript</div>
            </div>
          </div>
        </div>

        {/* Body two-column */}
        <div style={{ maxWidth: 1080, margin: '0 auto', width: '100%', boxSizing: 'border-box', padding: 'var(--gutter)', display: 'grid', gridTemplateColumns: '1fr 300px', gap: 'var(--space-xl)' }}>
          <article style={{ fontFamily: 'var(--font-body)', color: 'var(--text-secondary)' }}>
            <div style={{ borderLeft: '2px solid var(--violet)', paddingLeft: 16, marginBottom: 28 }}>
              <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: 'var(--text-primary)' }}>
                We maintain an <strong style={{ color: 'var(--cyan)' }}>overweight</strong> view. The earnings beat is priced in; the variant perception is that data-center supply unlocks two quarters earlier than consensus.
              </p>
            </div>
            {[
              { h: 'What the model saw', p: 'Our transcript NLP flagged a 31% increase in supply-confidence language versus the prior call, with management retiring the word "constrained" entirely. Cross-referenced against three component-supplier filings, the timeline is credible.' },
              { h: 'Where consensus is wrong', p: 'Sell-side is anchored on a gross-margin ceiling. We read the pricing commentary as a deliberate share-defense posture — margin gives way to volume, and volume is the multiple driver into next cycle.' },
              { h: 'Risks to the thesis', p: "A single-customer concentration remains the tail risk; a pull-forward in hyperscaler capex would invalidate the supply-unlock timing. We size the position accordingly." },
            ].map((s) => (
              <section key={s.h} style={{ marginBottom: 24 }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 520, fontSize: 22, letterSpacing: '-0.03em', color: 'var(--text-primary)', margin: '0 0 8px' }}>{s.h}</h2>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6 }}>{s.p}</p>
              </section>
            ))}
          </article>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            <MetricCard label="Price target" value="$1,420" delta="▲ +18% upside" deltaTone="positive" />
            <Card title="Key figures">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', rowGap: 10, fontFamily: 'var(--font-data)', fontSize: 13 }}>
                <span style={{ color: 'var(--text-muted)' }}>Rating</span><span style={{ color: 'var(--cyan)' }}>Overweight</span>
                <span style={{ color: 'var(--text-muted)' }}>Last close</span><span style={{ color: 'var(--text-primary)' }}>1,204.55</span>
                <span style={{ color: 'var(--text-muted)' }}>P/E (fwd)</span><span style={{ color: 'var(--text-primary)' }}>34.2x</span>
                <span style={{ color: 'var(--text-muted)' }}>Conviction</span><span style={{ color: 'var(--text-primary)' }}>84 / 100</span>
              </div>
            </Card>
            <Card title="Linked signals" padded={false}>
              {['EARNINGS_DRIFT','SUPPLY_UNLOCK','INSIDER_CLUSTER'].map((sig, i) => (
                <div key={sig} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', borderBottom: i < 2 ? '1px solid var(--border-internal)' : 'none' }}>
                  <StatusDot status="active" />
                  <span style={{ fontFamily: 'var(--font-data)', fontSize: 12, color: 'var(--text-secondary)' }}>{sig}</span>
                </div>
              ))}
            </Card>
          </aside>
        </div>
      </div>
    </>
  );
}

window.Brief = Brief;
