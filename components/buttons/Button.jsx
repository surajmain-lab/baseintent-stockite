import React from 'react';

/**
 * Welfin Button — the single interactive accent lives here.
 * Soft-mechanical 4px radius, 32px height, uppercase label tracking.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  disabled = false,
  full = false,
  children,
  style,
  ...rest
}) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-xs)',
    fontFamily: 'var(--font-body)',
    fontWeight: 'var(--weight-medium)',
    fontSize: 'var(--label-size)',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    borderRadius: 'var(--radius-sm)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    transition: 'var(--transition)',
    whiteSpace: 'nowrap',
    width: full ? '100%' : undefined,
    border: '1px solid transparent',
    height: size === 'sm' ? '26px' : 'var(--control-h)',
    padding: size === 'sm' ? '0 var(--space-sm)' : '0 var(--space-md)',
  };

  const variants = {
    primary: { background: 'var(--violet)', color: 'var(--on-violet)' },
    secondary: { background: 'transparent', color: 'var(--text-primary)', border: '1px solid var(--border-structural)' },
    ghost: { background: 'transparent', color: 'var(--text-meta)' },
    danger: { background: 'transparent', color: 'var(--red)', border: '1px solid var(--border-structural)' },
  };

  const sym = (name) => (
    <span className="material-symbols-outlined" style={{ fontSize: size === 'sm' ? 14 : 16 }}>{name}</span>
  );

  return (
    <button
      type="button"
      disabled={disabled}
      style={{ ...base, ...variants[variant], ...style }}
      onMouseEnter={(e) => {
        if (disabled) return;
        if (variant === 'primary') e.currentTarget.style.background = 'var(--violet-bright)';
        else e.currentTarget.style.background = 'var(--space-3)';
      }}
      onMouseLeave={(e) => {
        if (disabled) return;
        e.currentTarget.style.background = variants[variant].background;
      }}
      {...rest}
    >
      {icon && sym(icon)}
      {children}
      {iconRight && sym(iconRight)}
    </button>
  );
}
