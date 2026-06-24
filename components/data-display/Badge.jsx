import React from 'react';

/**
 * Welfin Badge — small uppercase status pill. Tonal fill + hairline border.
 */
export function Badge({ tone = 'neutral', children, style }) {
  const map = {
    neutral: { bg: 'var(--space-6)', fg: 'var(--text-secondary)', bd: 'var(--outline-variant)' },
    critical: { bg: 'rgba(147,0,10,0.25)', fg: 'var(--on-red)', bd: 'rgba(147,0,10,0.5)' },
    caution: { bg: 'rgba(224,115,29,0.15)', fg: 'var(--amber)', bd: 'rgba(224,115,29,0.4)' },
    active: { bg: 'rgba(0,177,194,0.15)', fg: 'var(--cyan)', bd: 'rgba(80,216,233,0.35)' },
    accent: { bg: 'rgba(94,107,255,0.15)', fg: 'var(--violet-soft)', bd: 'rgba(94,107,255,0.4)' },
  }[tone];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '2px 8px',
      background: map.bg, color: map.fg, border: `1px solid ${map.bd}`,
      borderRadius: 'var(--radius-xs)',
      fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 'var(--weight-medium)',
      letterSpacing: '0.06em', textTransform: 'uppercase', lineHeight: 1,
      ...style,
    }}>{children}</span>
  );
}
