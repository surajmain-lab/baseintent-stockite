import * as React from 'react';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Material Symbols icon name. */
  icon: string;
  size?: 'sm' | 'md';
  /** Persistent active/selected state. */
  active?: boolean;
  /** Accessible label (also used as tooltip). */
  label?: string;
}

/** Square ghost icon control for toolbars and headers. */
export function IconButton(props: IconButtonProps): JSX.Element;
