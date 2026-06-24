import * as React from 'react';

export interface AvatarProps {
  src?: string;
  /** Name used for initials fallback + alt text. */
  name?: string;
  size?: number;
  /** Violet AI-analyst treatment with a bot glyph fallback. */
  agent?: boolean;
  style?: React.CSSProperties;
}

/** Square-rounded user or AI-analyst chip. */
export function Avatar(props: AvatarProps): JSX.Element;
