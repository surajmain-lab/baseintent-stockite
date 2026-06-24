// Welfin Platform — app shell: fixed sidebar + sticky top bar.
// Mounts DS primitives from the compiled bundle namespace.
const { IconButton, Avatar, Input, Button, StatusDot } = window.WelfinDesignSystem_9eedb6;

const WELFIN_NAV = [
  { id: 'desk', label: 'Research Desk', icon: 'space_dashboard' },
  { id: 'signals', label: 'Signals', icon: 'sensors' },
  { id: 'theses', label: 'Theses', icon: 'target' },
  { id: 'reports', label: 'Briefs', icon: 'description' },
  { id: 'analysts', label: 'Analysts', icon: 'smart_toy' },
  { id: 'portfolios', label: 'Portfolios', icon: 'account_balance' },
];

function SideNav({ active, onNavigate }) {
  return (
    <nav style={{
      width: 248, flex: 'none', height: '100%',
      background: 'var(--space-1)', borderRight: '1px solid var(--border-structural)',
      display: 'flex', flexDirection: 'column', padding: '16px 0 24px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px 24px' }}>
        <span style={{ width: 26, height: 28 }}><img src="../../assets/welfin-mark.svg" alt="" style={{ width: '100%', height: '100%' }} /></span>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 520, fontSize: 18, letterSpacing: '-0.03em', color: 'var(--text-primary)' }}>Welfin</div>
          <div style={{ fontFamily: 'var(--font-data)', fontSize: 11, color: 'var(--text-meta)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <StatusDot status="active" size={5} /> desk live
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '0 8px', flex: 1 }}>
        {WELFIN_NAV.map((item) => {
          const on = item.id === active;
          return (
            <a key={item.id} href="#" onClick={(e) => { e.preventDefault(); onNavigate(item.id); }}
              style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px',
                textDecoration: 'none', borderRadius: 'var(--radius-sm)',
                color: on ? 'var(--cyan)' : 'var(--text-secondary)',
                background: on ? 'var(--space-2)' : 'transparent',
                borderRight: on ? '2px solid var(--cyan)' : '2px solid transparent',
                fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500,
                letterSpacing: '0.06em', textTransform: 'uppercase', transition: 'var(--transition)',
              }}
              onMouseEnter={(e) => { if (!on) { e.currentTarget.style.background = 'var(--space-6)'; e.currentTarget.style.color = 'var(--text-primary)'; } }}
              onMouseLeave={(e) => { if (!on) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; } }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 20 }}>{item.icon}</span>
              {item.label}
            </a>
          );
        })}
      </div>
      <div style={{ padding: '0 16px' }}>
        <Button variant="primary" icon="bolt" full>Brief me</Button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border-structural)' }}>
          <Avatar name="Jordan Hale" size={32} />
          <div style={{ fontFamily: 'var(--font-data)', fontSize: 12, color: 'var(--text-secondary)' }}>Jordan Hale</div>
        </div>
      </div>
    </nav>
  );
}

function TopBar({ title, subtitle, right }) {
  return (
    <header style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      height: 48, padding: '0 var(--gutter)', flex: 'none',
      borderBottom: '1px solid var(--border-structural)',
      background: 'var(--header-bg)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
      position: 'sticky', top: 0, zIndex: 30,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <Input icon="search" placeholder="Search tickers, theses, signals…" mono style={{ width: 320, height: 30 }} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {right}
        <IconButton icon="notifications" label="Alerts" />
        <IconButton icon="tune" label="Settings" />
      </div>
    </header>
  );
}

function Shell({ active, onNavigate, children }) {
  return (
    <div style={{ display: 'flex', height: '100%', width: '100%', background: 'var(--bg-app)', overflow: 'hidden' }}>
      <SideNav active={active} onNavigate={onNavigate} />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, height: '100%', overflow: 'hidden' }}>
        {children}
      </main>
    </div>
  );
}

Object.assign(window, { Shell, SideNav, TopBar, WELFIN_NAV });
