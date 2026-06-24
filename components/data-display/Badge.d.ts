import * as React from 'react';

export interface BadgeProps {
  tone?: 'neutral' | 'critical' | 'caution' | 'active' | 'accent';
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

/** Small uppercase status pill (severity, request state). */
export function Badge(props: BadgeProps): JSX.Element;
