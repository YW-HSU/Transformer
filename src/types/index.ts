export interface Chapter {
  id: string;
  number: number;
  title: string;
  slug: string;
  description: string;
}

export interface Section {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface MathBlockProps {
  formula: string;
  display?: boolean;
}

export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export interface SoftmaxData {
  label: string;
  value: number;
}

export interface AttentionMatrixData {
  row: number;
  col: number;
  value: number;
}

export interface PositionalEncodingData {
  position: number;
  dimension: number;
  sinValue: number;
  cosValue: number;
}

export interface Theme {
  mode: 'light' | 'dark';
  toggle: () => void;
}
