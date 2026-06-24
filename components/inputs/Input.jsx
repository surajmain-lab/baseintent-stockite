import React from 'react';

/**
 * Welfin Input — sunken panel field, 1px border, violet focus glow.
 */
export function Input({ icon, value, onChange, placeholder, type = 'text', mono = false, full = false, style, ...rest }) {
  const [focused, setFocused] = React.useState(false);
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-sm)',
      height: 'var(--control-h)',
      padding: '0 var(--space-sm)',
      background: 'var(--surface-card)',
      border: `1px solid ${focused ? 'var(--violet)' : 'var(--border-internal)'}`,
      boxShadow: focused ? 'var(--focus-glow)' : 'none',
      borderRadius: 'var(--radius-sm)',
      transition: 'var(--transition)',
      width: full ? '100%' : undefined,
      ...style,
    }}>
      {icon && <span className="material-symbols-outlined" style={{ fontSize: 16, color: 'var(--text-muted)' }}>{icon}</span>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          flex: 1,
          minWidth: 0,
          background: 'transparent',
          border: 'none',
          outline: 'none',
          color: 'var(--text-primary)',
          fontFamily: mono ? 'var(--font-data)' : 'var(--font-body)',
          fontSize: mono ? 'var(--data-size)' : 'var(--body-md-size)',
        }}
        {...rest}
      />
    </div>
  );
}
