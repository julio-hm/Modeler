import React, { useRef, useEffect, useState, useCallback } from 'react';
import { ThreeDModel } from '../../types';
import { NeumorphicCard } from '../common/NeumorphicCard';
import { NeumorphicButton } from '../common/NeumorphicButton';

interface SketchPanelProps {
  addModel: (modelData: Omit<ThreeDModel, 'id' | 'bimData'>) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export const SketchPanel: React.FC<SketchPanelProps> = ({ addModel, isLoading, setIsLoading }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const getCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) throw new Error('Canvas not found');
    return canvas;
  }

  const getContext = () => {
    const ctx = getCanvas().getContext('2d');
    if (!ctx) throw new Error('2D Context not found');
    return ctx;
  }

  useEffect(() => {
    const canvas = getCanvas();
    const ctx = getContext();
    // Set initial canvas size and styles
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    ctx.strokeStyle = '#5a6470';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
  }, []);

  const startDrawing = ({ nativeEvent }: React.MouseEvent) => {
    const { offsetX, offsetY } = nativeEvent;
    const ctx = getContext();
    ctx.beginPath();
    ctx.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  };

  const draw = ({ nativeEvent }: React.MouseEvent) => {
    if (!isDrawing) return;
    const { offsetX, offsetY } = nativeEvent;
    const ctx = getContext();
    ctx.lineTo(offsetX, offsetY);
    ctx.stroke();
  };

  const stopDrawing = () => {
    getContext().closePath();
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = getCanvas();
    const ctx = getContext();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleSubmit = useCallback(() => {
    setIsLoading(true);
    // Simulate processing
    setTimeout(() => {
      const newModel: Omit<ThreeDModel, 'id' | 'bimData'> = {
        name: `Boceto ${new Date().toLocaleTimeString()}`,
        shape: 'unknown', // Placeholder
        dimensions: { x: 10, y: 10, z: 1 }, // Placeholder
      };
      addModel(newModel);
      setIsLoading(false);
      clearCanvas();
    }, 1500);
  }, [addModel, setIsLoading]);

  return (
    <NeumorphicCard className="h-full flex flex-col gap-4 text-center">
      <h3 className="text-lg font-bold flex-shrink-0">Boceto 2D</h3>
      <div className="w-full flex-grow rounded-lg" style={{boxShadow: 'var(--neumorphic-shadow-inset)'}}>
        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-crosshair"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
        />
      </div>
      <div className="grid grid-cols-2 gap-2 flex-shrink-0">
        <NeumorphicButton onClick={clearCanvas} disabled={isLoading}>Limpiar</NeumorphicButton>
        <NeumorphicButton onClick={handleSubmit} disabled={isLoading}>
          Crear Modelo
        </NeumorphicButton>
      </div>
    </NeumorphicCard>
  );
};