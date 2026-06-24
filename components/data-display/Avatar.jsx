import React from 'react';

/**
 * Welfin Avatar — square-rounded user/agent chip with hairline border.
 * Falls back to initials. Use `agent` for the violet AI-analyst treatment.
 */
export function Avatar({ src, name = '', size = 32, agent = false, style }) {
  const initials = name.split(' ').map((w) => w[0]).filter(Boolean).slice(0, 2).join('').toUpperCase();
  return (
    <div style={{
      width: size, height: size, flex: 'none',
      borderRadius: 'var(--radius-sm)',
      border: '1px solid var(--outline-variant)',
      background: agent ? 'rgba(94,107,255,0.18)' : 'var(--space-5)',
      color: agent ? 'var(--violet-soft)' : 'var(--text-secondary)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
      fontFamily: 'var(--font-body)', fontSize: size * 0.36, fontWeight: 'var(--weight-medium)',
      ...style,
    }}>
      {src ? <img src={src} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        : agent ? <span className="material-symbols-outlined" style={{ fontSize: size * 0.56 }}>smart_toy</span>
        : initials}
    </div>
  );
}
