// Welfin Platform — Agent Console (agentic analyst chat with tool steps).
const { Avatar, StatusDot, Badge, Button, Input, Card } = window.WelfinDesignSystem_9eedb6;

const STEPS = [
  { icon: 'description', label: 'Read 10-Q · risk factors', done: true },
  { icon: 'query_stats', label: 'Pulled 5y revenue + margin series', done: true },
  { icon: 'forum', label: 'Parsed earnings call transcript', done: true },
  { icon: 'calculate', label: 'Ran DCF + comp screen', done: true },
];

function ToolSteps() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, margin: '4px 0 12px' }}>
      {STEPS.map((s) => (
        <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-data)', fontSize: 12, color: 'var(--text-muted)' }}>
          <span className="material-symbols-outlined" style={{ fontSize: 15, color: 'var(--cyan)' }}>{s.icon}</span>
          {s.label}
          <span className="material-symbols-outlined" style={{ fontSize: 14, color: 'var(--cyan)', marginLeft: 'auto' }}>check</span>
        </div>
      ))}
    </div>
  );
}

function UserMsg({ text }) {
  return (
    <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
      <div style={{ maxWidth: 560, background: 'var(--space-5)', border: '1px solid var(--border-structural)', borderRadius: 'var(--radius-md)', padding: '12px 16px', fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.5 }}>{text}</div>
      <Avatar name="Jordan Hale" size={32} />
    </div>
  );
}

function AgentMsg({ children, withSteps }) {
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <Avatar agent name="Atlas" size={32} />
      <div style={{ maxWidth: 620, flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <span style={{ fontFamily: 'var(--font-data)', fontSize: 13, color: 'var(--text-primary)' }}>Atlas</span>
          <StatusDot status="active" size={5} />
          <span style={{ fontFamily: 'var(--font-data)', fontSize: 11, color: 'var(--text-meta)' }}>Semiconductors analyst</span>
        </div>
        {withSteps && <ToolSteps />}
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{children}</div>
      </div>
    </div>
  );
}

function AgentConsole() {
  const [msgs, setMsgs] = React.useState([
    { who: 'user', text: 'Brief me on NVIDIA after the earnings call. Is the re-rating justified?' },
    { who: 'agent', steps: true, body: (
      <>
        <p style={{ margin: '0 0 10px' }}>Short answer: <strong style={{ color: 'var(--cyan)' }}>yes, but the reason has shifted.</strong> The beat is already in the price. What the call actually changed is the <em>supply timeline</em> — management retired "constrained" entirely and leaned into share defense.</p>
        <p style={{ margin: 0 }}>I've drafted a full brief with a $1,420 target (≈18% upside) and flagged single-customer concentration as the tail risk. Want me to open it or size a position?</p>
      </>
    ) },
  ]);
  const [draft, setDraft] = React.useState('');
  const scroller = React.useRef(null);

  const send = () => {
    if (!draft.trim()) return;
    const q = draft.trim();
    setDraft('');
    setMsgs((m) => [...m, { who: 'user', text: q }]);
    setTimeout(() => setMsgs((m) => [...m, { who: 'agent', steps: false, body: (
      <p style={{ margin: 0 }}>On it — pulling the latest filings and cross-checking against the desk's open theses. I'll have a confidence-scored read for you in a moment.</p>
    ) }]), 500);
  };
  React.useEffect(() => { if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight; }, [msgs]);

  return (
    <>
      <TopBar right={<Badge tone="accent">Atlas · working</Badge>} />
      <div ref={scroller} style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-xl) var(--gutter)' }}>
        <div style={{ maxWidth: 820, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
          {msgs.map((m, i) => m.who === 'user' ? <UserMsg key={i} text={m.text} /> : <AgentMsg key={i} withSteps={m.steps}>{m.body}</AgentMsg>)}
        </div>
      </div>
      <div style={{ flex: 'none', padding: 'var(--space-md) var(--gutter)', borderTop: '1px solid var(--border-internal)', background: 'var(--space-1)' }}>
        <div style={{ maxWidth: 820, margin: '0 auto', display: 'flex', gap: 8 }}>
          <Input full placeholder="Ask your analyst…" value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') send(); }} style={{ height: 40 }} />
          <Button variant="primary" icon="arrow_upward" onClick={send}>Send</Button>
        </div>
      </div>
    </>
  );
}

window.AgentConsole = AgentConsole;
