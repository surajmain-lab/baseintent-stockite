"use client";

import * as React from "react";

/**
 * Primary action control for Baseintent surfaces.
 * Ported verbatim from components/buttons/Button.jsx + Button.d.ts.
 */
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual treatment. `primary` is the solid violet accent — use sparingly, one per view. */
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
  /** Material Symbols icon name rendered before the label. */
  icon?: string;
  /** Material Symbols icon name rendered after the label. */
  iconRight?: string;
  disabled?: boolean;
  /** Stretch to container width. */
  full?: boolean;
  children?: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  disabled = false,
  full = false,
  children,
  style,
  ...rest
}: ButtonProps) {
  const base: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "var(--space-xs)",
    fontFamily: "var(--font-body)",
    fontWeight: "var(--weight-medium)" as React.CSSProperties["fontWeight"],
    fontSize: "var(--label-size)",
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    borderRadius: "var(--radius-sm)",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.4 : 1,
    transition: "var(--transition)",
    whiteSpace: "nowrap",
    width: full ? "100%" : undefined,
    border: "1px solid transparent",
    height: size === "sm" ? "26px" : "var(--control-h)",
    padding: size === "sm" ? "0 var(--space-sm)" : "0 var(--space-md)",
  };

  const variants: Record<NonNullable<ButtonProps["variant"]>, React.CSSProperties> = {
    primary: { background: "var(--violet)", color: "var(--on-violet)" },
    secondary: {
      background: "transparent",
      color: "var(--text-primary)",
      border: "1px solid var(--border-structural)",
    },
    ghost: { background: "transparent", color: "var(--text-meta)" },
    danger: {
      background: "transparent",
      color: "var(--red)",
      border: "1px solid var(--border-structural)",
    },
  };

  const sym = (name: string) => (
    <span
      className="material-symbols-outlined"
      style={{ fontSize: size === "sm" ? 14 : 16 }}
    >
      {name}
    </span>
  );

  return (
    <button
      type="button"
      disabled={disabled}
      style={{ ...base, ...variants[variant], ...style }}
      onMouseEnter={(e) => {
        if (disabled) return;
        if (variant === "primary")
          e.currentTarget.style.background = "var(--violet-bright)";
        else e.currentTarget.style.background = "var(--space-3)";
      }}
      onMouseLeave={(e) => {
        if (disabled) return;
        e.currentTarget.style.background = variants[variant].background as string;
      }}
      {...rest}
    >
      {icon && sym(icon)}
      {children}
      {iconRight && sym(iconRight)}
    </button>
  );
}
