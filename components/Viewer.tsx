import React, { Suspense } from 'react';
import { ThreeDModel } from '../types';
import { NeumorphicCard } from './common/NeumorphicCard';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { ThreeDObject } from './ThreeDObject';

const Loader: React.FC = () => (
  <div className="flex flex-col items-center gap-4">
    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-neumorphic-accent"></div>
    <p>La IA está pensando...</p>
  </div>
);

const WelcomeMessage: React.FC = () => (
   <div className="text-center opacity-80">
      <p className="text-lg font-semibold">Bienvenido a Bädi AI</p>
      <p>Usa las herramientas de la izquierda para crear un nuevo modelo 3D.</p>
    </div>
);

interface ViewerProps {
  model: ThreeDModel | null;
  isLoading: boolean;
}

export const Viewer: React.FC<ViewerProps> = ({ model, isLoading }) => {
  return (
    <NeumorphicCard className="h-full w-full flex flex-col">
      <h2 className="text-lg font-bold text-center mb-4 flex-shrink-0">Visor 3D</h2>
      <div className="flex-grow flex items-center justify-center shadow-neumorphic-inset rounded-lg p-1 bg-neumorphic-bg/70 relative cursor-grab active:cursor-grabbing">
        {isLoading ? (
          <Loader />
        ) : model ? (
          <Suspense fallback={<Loader />}>
            <Canvas camera={{ position: [10, 10, 10], fov: 35 }} shadows>
               <ambientLight intensity={1.5} />
               <directionalLight 
                  position={[8, 10, 5]} 
                  intensity={2.5} 
                  castShadow 
                  shadow-mapSize-width={2048}
                  shadow-mapSize-height={2048}
               />
               <ThreeDObject model={model} key={model.id} />
               <OrbitControls makeDefault autoRotate autoRotateSpeed={0.8} minDistance={2} maxDistance={50} />
               <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -5, 0]} receiveShadow>
                  <planeGeometry args={[100, 100]} />
                  <shadowMaterial transparent opacity={0.2} />
               </mesh>
            </Canvas>
          </Suspense>
        ) : (
          <WelcomeMessage />
        )}
         {model && !isLoading && (
          <div className="absolute bottom-2 right-2 text-xs bg-black/10 px-2 py-1 rounded pointer-events-none" style={{color: 'var(--text-color)'}}>
            Click y arrastra para rotar. Usa la rueda del mouse para hacer zoom.
          </div>
        )}
      </div>
    </NeumorphicCard>
  );
};