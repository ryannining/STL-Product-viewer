export interface SavedScreenshot {
  id: string;
  timestamp: number;
  imageData: string;
  label: string;
}

export interface ViewportConfig {
  id: string;
  name: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  zoom: number;
}

export enum AppViewMode {
  QUAD = 'QUAD',
  SINGLE = 'SINGLE'
}
