import React, { useState, useCallback } from 'react';
import { ThreeDModel } from '../../types';
import { NeumorphicCard } from '../common/NeumorphicCard';
import { NeumorphicButton } from '../common/NeumorphicButton';
import { NeumorphicInput } from '../common/NeumorphicInput';
import { generateModelFromText } from '../../services/geminiService';

interface AiAssistantPanelProps {
  addModel: (modelData: Omit<ThreeDModel, 'id' | 'bimData' | 'sourceCommand'> & { sourceCommand?: string }) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  addNotification: (message: string, type: 'success' | 'error') => void;
}

export const AiAssistantPanel: React.FC<AiAssistantPanelProps> = ({ addModel, isLoading, setIsLoading, addNotification }) => {
  const [prompt, setPrompt] = useState<string>('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  
  const handleSubmit = useCallback(async () => {
    if (!prompt.trim() || isLoading) return;
    setIsLoading(true);
    setCommandHistory(prev => [...prev, prompt]);
    
    const result = await generateModelFromText(prompt);
    
    if (result) {
      addModel({ ...result, sourceCommand: prompt });
    } else {
      addNotification("La IA no pudo generar un modelo a partir de esa instrucción. Intenta ser más específico.", "error");
    }

    setPrompt('');
    setIsLoading(false);
  }, [prompt, isLoading, setIsLoading, addModel, addNotification]);

  return (
    <NeumorphicCard className="flex flex-col h-full p-4">
      <h3 className="text-lg font-bold mb-4 text-center">Asistente IA</h3>
      <div className="flex-grow flex flex-col gap-4">
        <NeumorphicInput
          placeholder="ej: 'crea una esfera de 30 metros de diámetro'"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={3}
          disabled={isLoading}
        />
        <NeumorphicButton onClick={handleSubmit} disabled={isLoading || !prompt.trim()}>
          {isLoading ? 'Generando...' : 'Crear Modelo'}
        </NeumorphicButton>
      </div>
       <div className="mt-4 flex-shrink-0">
         <h4 className="font-semibold text-sm mb-2">Historial de Comandos</h4>
         <div className="text-xs p-2 rounded-md h-24 overflow-y-auto space-y-1" style={{boxShadow: 'var(--neumorphic-shadow-inset)'}}>
           {commandHistory.length > 0 ? commandHistory.map((cmd, index) => (
             <p key={index} className="opacity-70">
                &gt; {cmd}
             </p>
           )).reverse() : <p className="opacity-50">Aún no hay comandos.</p>}
         </div>
       </div>
    </NeumorphicCard>
  );
};