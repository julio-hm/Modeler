import React from 'react';
import { ThreeDModel } from '../types';
import { NeumorphicCard } from './common/NeumorphicCard';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface PropertiesPanelProps {
  model: ThreeDModel | null;
}

const InfoRow: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div className="flex justify-between items-center text-sm py-2 border-b" style={{borderColor: 'var(--text-color-secondary)'}}>
    <span className="font-semibold">{label}</span>
    <span className="text-right">{value}</span>
  </div>
);

const translateShape = (shape: string) => {
    switch (shape) {
        case 'sphere': return 'Esfera';
        case 'cube': return 'Cubo';
        case 'cylinder': return 'Cilindro';
        case 'unknown': return 'Desconocido';
        default: return shape;
    }
}

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({ model }) => {
  if (!model) {
    return (
      <NeumorphicCard className="h-full flex items-center justify-center">
        <p className="text-center">Selecciona un modelo para ver sus propiedades.</p>
      </NeumorphicCard>
    );
  }

  const chartData = [
    { name: 'Volumen', value: model.bimData.volume, unit: 'm³' },
    { name: 'Área', value: model.bimData.surfaceArea, unit: 'm²' },
  ];

  return (
    <NeumorphicCard className="h-full w-full flex flex-col p-4">
      <h2 className="text-lg font-bold text-center mb-4 flex-shrink-0 text-neumorphic-text">Propiedades BIM: {model.name}</h2>
      <div className="flex-grow overflow-y-auto pr-2 space-y-6">
        <div>
            <h3 className="font-semibold text-md mb-2">Detalles</h3>
            <div className="space-y-1 p-3 rounded-lg" style={{boxShadow: 'var(--neumorphic-shadow-inset)'}}>
                <InfoRow label="Forma" value={translateShape(model.shape)} />
                <InfoRow label="Material" value={model.bimData.material} />
                {model.sourceCommand && <InfoRow label="Origen" value={<span className="italic">"{model.sourceCommand}"</span>} />}
            </div>
        </div>
        
        <div>
            <h3 className="font-semibold text-md mb-2">Datos Físicos</h3>
            <div className="w-full h-48">
              <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#000000" opacity={0.1}/>
                      <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                      <YAxis stroke="#6b7280" fontSize={12} />
                      <Tooltip 
                        contentStyle={{ 
                            backgroundColor: '#e0e5ec', 
                            border: 'none', 
                            borderRadius: '8px',
                            boxShadow: '7px 7px 14px #a3b1c6, -7px -7px 14px #ffffff'
                        }}
                        labelStyle={{ color: '#374151', fontWeight: 'bold' }}
                        itemStyle={{ color: '#1f2937' }}
                        formatter={(value, name, props) => [`${value} ${props.payload.unit}`, name]}
                      />
                      <Bar dataKey="value" fill="#6b7280" radius={[4, 4, 0, 0]} />
                  </BarChart>
              </ResponsiveContainer>
            </div>
        </div>
        
        <div>
            <h3 className="font-semibold text-md mb-2">Costo y Peso</h3>
            <div className="space-y-1 p-3 rounded-lg" style={{boxShadow: 'var(--neumorphic-shadow-inset)'}}>
                <InfoRow label="Costo Estimado" value={`$${model.bimData.cost.toLocaleString()}`} />
                <InfoRow label="Peso Estimado" value={`${model.bimData.weight.toLocaleString()} kg`} />
            </div>
        </div>
      </div>
    </NeumorphicCard>
  );
};