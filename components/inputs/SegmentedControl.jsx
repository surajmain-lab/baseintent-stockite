import React from 'react';

/**
 * Welfin SegmentedControl — sunken track with a raised active segment.
 * Used for time-range and scope switches (1H / 24H / 7D, All / My Team).
 */
export function SegmentedControl({ options, value, onChange, style }) {
  return (
    <div style={{
      display: 'inline-flex',
      padding: 2,
      gap: 2,
      background: 'var(--surface-sunken)',
      border: '1px solid var(--border-internal)',
      borderRadius: 'var(--radius-sm)',
      ...style,
    }}>
      {options.map((opt) => {
        const val = typeof opt === 'string' ? opt : opt.value;
        const label = typeof opt === 'string' ? opt : opt.label;
        const active = val === value;
        return (
          <button
            key={val}
            type="button"
            onClick={() => onChange && onChange(val)}
            style={{
              padding: '0 10px',
              height: 24,
              borderRadius: 'var(--radius-xs)',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              fontSize: 11,
              fontWeight: 'var(--weight-medium)',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              transition: 'var(--transition)',
              background: active ? 'var(--surface-raised)' : 'transparent',
              color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
              boxShadow: active ? 'var(--shimmer-soft)' : 'none',
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
