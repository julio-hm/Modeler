export type Tool = 'ai' | 'upload' | 'sketch';

export interface Dimensions {
  radius?: number;
  width?: number;
  height?: number;
  depth?: number;
}

export interface BimData {
  volume: number;
  surfaceArea: number;
  material: string;
  cost: number;
  weight: number;
}

export interface ThreeDModel {
  id: string;
  name: string;
  shape: 'sphere' | 'cube' | 'cylinder' | 'unknown';
  dimensions: Dimensions;
  bimData: BimData;
  sourceCommand?: string;
}

export interface Notification {
    id: number;
    message: string;
    type: 'success' | 'error';
}