import { Dimensions, BimData, ThreeDModel } from '../types';

export const generateBimData = (shape: ThreeDModel['shape'], dimensions: Dimensions): BimData => {
  let volume = 0;
  let surfaceArea = 0;

  switch (shape) {
    case 'sphere':
      const r = dimensions.radius || 1;
      volume = (4 / 3) * Math.PI * Math.pow(r, 3);
      surfaceArea = 4 * Math.PI * Math.pow(r, 2);
      break;
    case 'cube':
      const s = dimensions.width || 1;
      volume = Math.pow(s, 3);
      surfaceArea = 6 * Math.pow(s, 2);
      break;
    case 'cylinder':
      const cyR = dimensions.radius || 1;
      const cyH = dimensions.height || 1;
      volume = Math.PI * Math.pow(cyR, 2) * cyH;
      surfaceArea = (2 * Math.PI * cyR * cyH) + (2 * Math.PI * Math.pow(cyR, 2));
      break;
    default:
        volume = 100 + Math.random() * 100;
        surfaceArea = 50 + Math.random() * 50;
  }
  
  const density = 2400; // kg/m^3 (Concrete)
  const weight = volume * density;
  const costPerCubicMeter = 150; // $
  const cost = volume * costPerCubicMeter;

  return {
    volume: parseFloat(volume.toFixed(2)),
    surfaceArea: parseFloat(surfaceArea.toFixed(2)),
    material: 'Concreto Reforzado',
    cost: parseFloat(cost.toFixed(2)),
    weight: parseFloat(weight.toFixed(2)),
  };
};