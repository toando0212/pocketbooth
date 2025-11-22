import { FrameConfig, LayoutType, FilterType } from "./types";

export const FRAMES: FrameConfig[] = [
  { name: 'Classic White', color: '#FFFFFF', textColor: '#000000' },
  { name: 'Midnight Black', color: '#1A1A1A', textColor: '#FFFFFF' },
  { name: 'Soft Pink', color: '#FFC8DD', textColor: '#590D22' },
  { name: 'Sky Blue', color: '#BDE0FE', textColor: '#03045E' },
  { name: 'Lemon Cream', color: '#FDFD96', textColor: '#4A4A4A' },
  { name: 'Sage Green', color: '#CCD5AE', textColor: '#3A4128' },
];

export const LAYOUT_DETAILS = {
  [LayoutType.STRIP]: { count: 4, label: 'Photo Strip', cols: 1, aspectRatio: 3/4 },
  [LayoutType.GRID]: { count: 4, label: 'Grid Shot', cols: 2, aspectRatio: 1 },
  [LayoutType.SINGLE]: { count: 1, label: 'Portrait', cols: 1, aspectRatio: 3/4 },
};

export const TIMER_OPTIONS = [3, 5, 10];

export const COLORS = {
  pink: '#FFB7B2',
  blue: '#AEC6CF',
  cream: '#FDFD96',
  green: '#C1E1C1',
  dark: '#1a1a1a',
};

// Simple tint colors to simulate filters in MVP
export const FILTER_STYLES: Record<FilterType, { tint: string, opacity: number }> = {
  [FilterType.NORMAL]: { tint: 'transparent', opacity: 0 },
  [FilterType.SEPIA]: { tint: '#704214', opacity: 0.3 },
  [FilterType.VINTAGE]: { tint: '#FFFF00', opacity: 0.15 },
  [FilterType.BW]: { tint: '#333333', opacity: 0.6 }, // Imperfect simulation, but works for MVP
};
