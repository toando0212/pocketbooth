export enum AppStep {
  LANDING = 'LANDING',
  LAYOUT_SELECT = 'LAYOUT_SELECT',
  CAPTURE = 'CAPTURE',
  EDITOR = 'EDITOR',
  RESULT = 'RESULT'
}

export enum LayoutType {
  STRIP = 'STRIP', // 1x4 vertical
  GRID = 'GRID',   // 2x2 square
  SINGLE = 'SINGLE' // 1 big photo
}

export enum FilterType {
  NORMAL = 'normal',
  SEPIA = 'sepia',
  VINTAGE = 'vintage',
  BW = 'bw',
}

export interface PhotoData {
  id: string;
  uri: string; // Changed from dataUrl to uri for RN
  timestamp: number;
}

export interface FrameConfig {
  color: string;
  name: string;
  textColor: string;
}

export interface BoothConfig {
  layout: LayoutType;
  timerDuration: number; // 3, 5, 10
  isMirrored: boolean;
  flashEnabled: boolean;
}

export type RootStackParamList = {
  Landing: undefined;
  LayoutSelect: undefined;
  Capture: { config: BoothConfig };
  Editor: { photos: PhotoData[]; config: BoothConfig };
  Result: { finalImageUri: string };
};
