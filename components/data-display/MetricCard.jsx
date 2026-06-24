import React from 'react';
import { StatusDot } from './StatusDot.jsx';

/**
 * Welfin MetricCard — KPI block. Large Manrope 520 value, uppercase label,
 * mono delta line, and a corner status dot.
 */
export function MetricCard({ label, value, delta, deltaTone = 'neutral', status, style }) {
  const tone = {
    positive: 'var(--cyan)',
    negative: 'var(--red)',
    caution: 'var(--amber)',
    neutral: 'var(--text-meta)',
  }[deltaTone];
  return (
    <div style={{
      position: 'relative',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-divider)',
      borderRadius: 'var(--radius-md)',
      padding: 'var(--space-md)',
      boxShadow: 'var(--shimmer)',
      overflow: 'hidden',
      ...style,
    }}>
      {status && <div style={{ position: 'absolute', top: 'var(--space-md)', right: 'var(--space-md)' }}><StatusDot status={status} /></div>}
      <div style={{
        fontFamily: 'var(--font-body)', fontSize: 'var(--label-size)', fontWeight: 'var(--weight-medium)',
        letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 'var(--space-sm)',
      }}>{label}</div>
      <div style={{
        fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-display)',
        fontSize: 'var(--h2-size)', letterSpacing: 'var(--h2-track)', color: 'var(--text-primary)',
        fontVariantNumeric: 'tabular-nums', lineHeight: 1,
      }}>{value}</div>
      {delta && (
        <div style={{
          marginTop: 'var(--space-xs)', fontFamily: 'var(--font-data)', fontSize: 'var(--data-size)',
          fontVariantNumeric: 'tabular-nums', color: tone, display: 'flex', alignItems: 'center', gap: 4,
        }}>{delta}</div>
      )}
    </div>
  );
}
