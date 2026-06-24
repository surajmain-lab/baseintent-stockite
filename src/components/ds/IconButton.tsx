"use client";

import * as React from "react";

/**
 * Square ghost icon control for toolbars and headers.
 * Ported verbatim from components/buttons/IconButton.jsx + IconButton.d.ts.
 */
export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Material Symbols icon name. */
  icon: string;
  size?: "sm" | "md";
  /** Persistent active/selected state. */
  active?: boolean;
  /** Accessible label (also used as tooltip). */
  label?: string;
}

export function IconButton({
  icon,
  size = "md",
  active = false,
  label,
  style,
  ...rest
}: IconButtonProps) {
  const dim = size === "sm" ? 28 : 32;
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      style={{
        width: dim,
        height: dim,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "var(--radius-sm)",
        border: "1px solid transparent",
        background: active ? "var(--space-5)" : "transparent",
        color: active ? "var(--text-primary)" : "var(--text-secondary)",
        cursor: "pointer",
        transition: "var(--transition)",
        ...style,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--space-5)";
        e.currentTarget.style.color = "var(--text-primary)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = active
          ? "var(--space-5)"
          : "transparent";
        e.currentTarget.style.color = active
          ? "var(--text-primary)"
          : "var(--text-secondary)";
      }}
      {...rest}
    >
      <span
        className="material-symbols-outlined"
        style={{ fontSize: size === "sm" ? 16 : 18 }}
      >
        {icon}
      </span>
    </button>
  );
}
