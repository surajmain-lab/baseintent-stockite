import React from 'react';

/**
 * Welfin StatusDot — 6px indicator with a soft glow. The only bright pixels
 * on a calm screen, so reserve for live/positive, caution, and critical.
 */
export function StatusDot({ status = 'active', size = 6, pulse = false, style }) {
  const map = {
    active: { c: 'var(--cyan)', g: 'var(--glow-active)' },
    caution: { c: 'var(--amber-deep)', g: 'var(--glow-caution)' },
    critical: { c: 'var(--red)', g: 'var(--glow-critical)' },
    idle: { c: 'var(--outline-variant)', g: 'none' },
  }[status];
  return (
    <span
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        borderRadius: '50%',
        background: map.c,
        boxShadow: map.g,
        animation: pulse ? 'welfin-pulse 1.8s ease-in-out infinite' : undefined,
        ...style,
      }}
    >
      <style>{'@keyframes welfin-pulse{0%,100%{opacity:1}50%{opacity:.4}}'}</style>
    </span>
  );
}
