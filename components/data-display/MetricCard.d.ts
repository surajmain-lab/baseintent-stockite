import * as React from 'react';

/**
 * KPI block with large display value and delta line.
 * @startingPoint section="Surfaces" subtitle="KPI metric with delta + status dot" viewport="700x300"
 */
export interface MetricCardProps {
  /** Uppercase metric label. */
  label: string;
  /** Headline value (rendered in display font, tabular figures). */
  value: React.ReactNode;
  /** Secondary delta / context line. */
  delta?: React.ReactNode;
  /** Color of the delta line. */
  deltaTone?: 'positive' | 'negative' | 'caution' | 'neutral';
  /** Corner status indicator. */
  status?: 'active' | 'caution' | 'critical';
  style?: React.CSSProperties;
}

export function MetricCard(props: MetricCardProps): JSX.Element;
