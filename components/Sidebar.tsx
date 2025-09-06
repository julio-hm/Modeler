import React from 'react';
import { Tool, ThreeDModel } from '../types';
import { NeumorphicButton } from './common/NeumorphicButton';
import { NeumorphicCard } from './common/NeumorphicCard';
import { AIIcon } from './icons/AIIcon';
import { UploadIcon } from './icons/UploadIcon';
import { SketchIcon } from './icons/SketchIcon';
import { AiAssistantPanel } from './panels/AiAssistantPanel';
import { FileUploadPanel } from './panels/FileUploadPanel';
import { SketchPanel } from './panels/SketchPanel';

interface SidebarProps {
  activeTool: Tool;
  setActiveTool: (tool: Tool) => void;
  addModel: (modelData: Omit<ThreeDModel, 'id' | 'bimData'>) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  models: ThreeDModel[];
  selectedModelId: string | null;
  setSelectedModelId: (id: string) => void;
  addNotification: (message: string, type: 'success' | 'error') => void;
}

export const Sidebar: React.FC<SidebarProps> = (props) => {
  const { activeTool, setActiveTool, models, selectedModelId, setSelectedModelId } = props;

  const renderActivePanel = () => {
    switch (activeTool) {
      case 'ai':
        return <AiAssistantPanel {...props} />;
      case 'upload':
        return <FileUploadPanel {...props} />;
      case 'sketch':
        return <SketchPanel {...props} />;
      default:
        return null;
    }
  };

  return (
    <aside className="w-full md:w-96 p-4 flex flex-col gap-4 overflow-y-auto" style={{backgroundColor: 'var(--neumorphic-bg)'}}>
      <NeumorphicCard>
        <div className="grid grid-cols-3 gap-2">
          <NeumorphicButton onClick={() => setActiveTool('ai')} active={activeTool === 'ai'} title="Asistente IA">
            <AIIcon className={`w-6 h-6 mx-auto ${activeTool === 'ai' ? 'text-neumorphic-accent' : 'text-neumorphic-text-secondary'}`}/>
          </NeumorphicButton>
          <NeumorphicButton onClick={() => setActiveTool('upload')} active={activeTool === 'upload'} title="Subir Archivo">
            <UploadIcon className={`w-6 h-6 mx-auto ${activeTool === 'upload' ? 'text-neumorphic-accent' : 'text-neumorphic-text-secondary'}`} />
          </NeumorphicButton>
          <NeumorphicButton onClick={() => setActiveTool('sketch')} active={activeTool === 'sketch'} title="Boceto 2D">
            <SketchIcon className={`w-6 h-6 mx-auto ${activeTool === 'sketch' ? 'text-neumorphic-accent' : 'text-neumorphic-text-secondary'}`} />
          </NeumorphicButton>
        </div>
      </NeumorphicCard>

      <div className="flex-grow">{renderActivePanel()}</div>
      
      <NeumorphicCard className="flex-shrink-0">
        <h3 className="font-semibold mb-3 text-center text-neumorphic-text">Modelos Creados</h3>
        <div className="max-h-48 overflow-y-auto pr-2 space-y-2">
          {models.length === 0 ? (
            <p className="text-center text-sm text-neumorphic-text-secondary">Aún no se han creado modelos.</p>
          ) : (
            models.map(model => (
              <button
                key={model.id}
                onClick={() => setSelectedModelId(model.id)}
                className={`w-full text-left p-2 rounded-md transition-all text-neumorphic-text ${selectedModelId === model.id ? 'shadow-neumorphic-inset bg-neumorphic-accent/10' : 'hover:shadow-neumorphic'}`}
              >
                {model.name}
              </button>
            ))
          )}
        </div>
      </NeumorphicCard>
    </aside>
  );
};