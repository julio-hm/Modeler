import React, { useState, useMemo, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { Viewer } from './components/Viewer';
import { PropertiesPanel } from './components/PropertiesPanel';
import { Header } from './components/Header';
import { Tool, ThreeDModel, Notification } from './types';
import { generateBimData } from './utils/bimDataGenerator';
import { NotificationToast } from './components/common/NotificationToast';

const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<Tool>('ai');
  const [models, setModels] = useState<ThreeDModel[]>([]);
  const [selectedModelId, setSelectedModelId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const selectedModel = useMemo(() => {
    return models.find(m => m.id === selectedModelId) || null;
  }, [models, selectedModelId]);
  
  const removeNotification = useCallback((id: number) => {
    setNotifications(current => current.filter(n => n.id !== id));
  }, []);

  const addNotification = useCallback((message: string, type: 'success' | 'error') => {
    const newNotification: Notification = {
      id: Date.now(),
      message,
      type,
    };
    setNotifications(current => [...current, newNotification]);
    setTimeout(() => removeNotification(newNotification.id), 5000);
  }, [removeNotification]);


  const addModel = (modelData: Omit<ThreeDModel, 'id' | 'bimData'>) => {
    const newId = `model_${Date.now()}`;
    const newModel: ThreeDModel = {
      id: newId,
      ...modelData,
      bimData: generateBimData(modelData.shape, modelData.dimensions),
    };
    setModels(prevModels => [...prevModels, newModel]);
    setSelectedModelId(newId);
    addNotification(`Modelo '${newModel.name}' creado exitosamente.`, 'success');
  };

  return (
    <div className="flex flex-col h-screen font-sans text-neumorphic-text bg-neumorphic-bg overflow-hidden">
      <Header />
      <div className="flex flex-col md:flex-row flex-grow overflow-hidden">
        <Sidebar 
          activeTool={activeTool} 
          setActiveTool={setActiveTool} 
          addModel={addModel}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
          models={models}
          selectedModelId={selectedModelId}
          setSelectedModelId={setSelectedModelId}
          addNotification={addNotification}
        />
        <main className="flex-grow flex flex-col md:flex-row p-4 sm:p-6 lg:p-8 gap-8 overflow-y-auto">
          <div className="flex-grow md:w-2/3 h-full min-h-[300px] md:min-h-0">
            <Viewer model={selectedModel} isLoading={isLoading} />
          </div>
          <div className="md:w-1/3 h-full min-h-[400px] md:min-h-0">
            <PropertiesPanel model={selectedModel} />
          </div>
        </main>
      </div>
      <div className="absolute top-20 right-4 z-50 space-y-2">
        {notifications.map(notification => (
          <NotificationToast
            key={notification.id}
            message={notification.message}
            type={notification.type}
            onDismiss={() => removeNotification(notification.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default App;