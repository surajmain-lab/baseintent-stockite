import * as React from 'react';

/**
 * Primary data panel for Welfin views.
 * @startingPoint section="Surfaces" subtitle="Titled data panel with optional shimmer" viewport="700x300"
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Uppercase header label. Omit for a bare panel. */
  title?: string;
  /** Material Symbols icon beside the title. */
  icon?: string;
  /** Right-aligned node in the header (e.g. a SegmentedControl or ghost Button). */
  action?: React.ReactNode;
  /** Show the 1px top white "shimmer" edge for high-priority panels. */
  shimmer?: boolean;
  /** Apply default body padding. */
  padded?: boolean;
  children?: React.ReactNode;
}

export function Card(props: CardProps): JSX.Element;
