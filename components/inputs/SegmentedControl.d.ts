import * as React from 'react';

export type SegmentOption = string | { value: string; label: string };

export interface SegmentedControlProps {
  options: SegmentOption[];
  value: string;
  onChange?: (value: string) => void;
  style?: React.CSSProperties;
}

/** Sunken-track toggle with a raised active segment (time ranges, scopes). */
export function SegmentedControl(props: SegmentedControlProps): JSX.Element;
