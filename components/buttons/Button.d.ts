import * as React from 'react';

/**
 * Primary action control for Welfin surfaces.
 * @startingPoint section="Buttons" subtitle="Accent + secondary + ghost actions" viewport="700x230"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual treatment. `primary` is the solid violet accent — use sparingly, one per view. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md';
  /** Material Symbols icon name rendered before the label. */
  icon?: string;
  /** Material Symbols icon name rendered after the label. */
  iconRight?: string;
  disabled?: boolean;
  /** Stretch to container width. */
  full?: boolean;
  children?: React.ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;
