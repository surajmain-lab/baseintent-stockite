import * as React from 'react';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'style'> {
  /** Optional leading Material Symbols icon (e.g. "search"). */
  icon?: string;
  /** Render input text in the tabular data font. */
  mono?: boolean;
  /** Stretch to container width. */
  full?: boolean;
  style?: React.CSSProperties;
}

/** Sunken field with violet focus glow. */
export function Input(props: InputProps): JSX.Element;
