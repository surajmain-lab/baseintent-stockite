import React from 'react';

/**
 * Welfin Card — primary data panel. Tonal surface, 1px structural border,
 * 8px radius. Optional header divider and top "shimmer" edge for priority.
 */
export function Card({ title, icon, action, shimmer = false, padded = true, children, style, ...rest }) {
  return (
    <div
      style={{
        position: 'relative',
        background: 'var(--surface-card)',
        border: '1px solid var(--border-card)',
        borderRadius: 'var(--radius-md)',
        boxShadow: shimmer ? 'var(--shimmer)' : 'none',
        overflow: 'hidden',
        ...style,
      }}
      {...rest}
    >
      {title && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px var(--space-md)',
          borderBottom: '1px solid var(--border-divider)',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-sm)',
            fontFamily: 'var(--font-body)', fontSize: 'var(--label-size)', fontWeight: 'var(--weight-medium)',
            letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-secondary)',
          }}>
            {icon && <span className="material-symbols-outlined" style={{ fontSize: 16 }}>{icon}</span>}
            {title}
          </div>
          {action}
        </div>
      )}
      <div style={{ padding: padded ? 'var(--space-md)' : 0 }}>{children}</div>
    </div>
  );
}
