import React, { useEffect, useState } from 'react';

interface NotificationToastProps {
  message: string;
  type: 'success' | 'error';
  onDismiss: () => void;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({ message, type, onDismiss }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
        const timer = setTimeout(() => {
            setIsVisible(false);
            // Allow time for fade-out animation before calling onDismiss
            setTimeout(onDismiss, 300);
        }, 4700); 

        return () => clearTimeout(timer);
    }, [onDismiss]);

    const bgColor = type === 'error' ? 'bg-red-200' : 'bg-green-200';
    const textColor = type === 'error' ? 'text-red-800' : 'text-green-800';
    const borderColor = type === 'error' ? 'border-red-400' : 'border-green-400';

    return (
        <div 
            className={`w-80 p-4 rounded-lg shadow-neumorphic flex items-center justify-between transition-all duration-300 ease-in-out transform ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'} ${bgColor} border ${borderColor}`}
            role="alert"
        >
            <p className={`text-sm font-medium ${textColor}`}>{message}</p>
            <button 
                onClick={onDismiss} 
                className={`ml-4 text-xl font-semibold transition-colors duration-200 hover:opacity-70 ${textColor}`}
                aria-label="Cerrar notificación"
            >
                &times;
            </button>
        </div>
    );
};
