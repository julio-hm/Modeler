import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ThreeDModel } from '../types';
import { useFrame } from '@react-three/fiber';

interface ThreeDObjectProps {
  model: ThreeDModel;
}

// Un factor de escala simple para que las dimensiones se vean razonables en el visor
const SCALE_FACTOR = 0.1;

export const ThreeDObject: React.FC<ThreeDObjectProps> = ({ model }) => {
  const meshRef = useRef<THREE.Mesh>(null!);

  const geometry = useMemo(() => {
    let newGeometry: THREE.BufferGeometry;
    switch (model.shape) {
      case 'sphere':
        const radius = (model.dimensions.radius || 1) * SCALE_FACTOR;
        newGeometry = new THREE.SphereGeometry(radius, 32, 32);
        break;
      case 'cube':
        const width = (model.dimensions.width || 1) * SCALE_FACTOR;
        const height = (model.dimensions.height || width) * SCALE_FACTOR;
        const depth = (model.dimensions.depth || width) * SCALE_FACTOR;
        newGeometry = new THREE.BoxGeometry(width, height, depth);
        break;
      case 'cylinder':
        const cylRadius = (model.dimensions.radius || 1) * SCALE_FACTOR;
        const cylHeight = (model.dimensions.height || 1) * SCALE_FACTOR;
        newGeometry = new THREE.CylinderGeometry(cylRadius, cylRadius, cylHeight, 32);
        break;
      default:
        // Representación para forma desconocida
        newGeometry = new THREE.IcosahedronGeometry(1 * SCALE_FACTOR, 0);
        break;
    }
    // Centrar la geometría hace que la rotación se sienta más natural
    newGeometry.center();
    return newGeometry;
  }, [model]);

  // Anima la aparición del objeto al crearse
  useFrame((state, delta) => {
    if (meshRef.current) {
        meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry} scale={[0,0,0]} castShadow>
      <meshStandardMaterial 
        color="#cccccc" 
        roughness={0.5} 
        metalness={0.1} 
      />
    </mesh>
  );
};
