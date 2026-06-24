import * as React from 'react';

export interface StatusDotProps {
  status?: 'active' | 'caution' | 'critical' | 'idle';
  /** Diameter in px. Default 6. */
  size?: number;
  /** Slow opacity pulse for live signals. */
  pulse?: boolean;
  style?: React.CSSProperties;
}

/** 6px glowing status indicator — the only bright accent on a calm screen. */
export function StatusDot(props: StatusDotProps): JSX.Element;
