import React, { useState, useCallback, useRef } from 'react';
import { ThreeDModel } from '../../types';
import { NeumorphicCard } from '../common/NeumorphicCard';
import { NeumorphicButton } from '../common/NeumorphicButton';
import { UploadIcon } from '../icons/UploadIcon';

interface FileUploadPanelProps {
  addModel: (modelData: Omit<ThreeDModel, 'id' | 'bimData'>) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export const FileUploadPanel: React.FC<FileUploadPanelProps> = ({ addModel, isLoading, setIsLoading }) => {
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = useCallback(() => {
    if (!file) return;
    setIsLoading(true);
    // Simulate processing
    setTimeout(() => {
      const newModel: Omit<ThreeDModel, 'id' | 'bimData'> = {
        name: file.name.split('.').slice(0, -1).join('.'),
        shape: 'unknown', // Placeholder
        dimensions: { x: 10, y: 10, z: 10 }, // Placeholder
      };
      addModel(newModel);
      setIsLoading(false);
      setFile(null);
      setFileName('');
    }, 1500);
  }, [file, addModel, setIsLoading]);

  return (
    <NeumorphicCard className="h-full flex flex-col justify-center items-center gap-4 text-center">
      <input 
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".ifc,.rvt,.step,.obj"
      />
      <div 
        className="w-24 h-24 rounded-full flex items-center justify-center cursor-pointer" 
        style={{boxShadow: 'var(--neumorphic-shadow)'}}
        onClick={handleButtonClick}
      >
        <UploadIcon className="w-10 h-10" />
      </div>
      <p className="text-sm h-10">{fileName || 'Haz clic para seleccionar un archivo'}</p>
      <NeumorphicButton onClick={handleSubmit} disabled={isLoading || !file} className="w-full">
        {isLoading ? 'Procesando...' : 'Cargar Modelo'}
      </NeumorphicButton>
    </NeumorphicCard>
  );
};