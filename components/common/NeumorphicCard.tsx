import React, { useState } from 'react';

interface NeumorphicCardProps {
  children: React.ReactNode;
  className?: string;
  padding?: string;
  onClick?: () => void;
}

export const NeumorphicCard: React.FC<NeumorphicCardProps> = ({ children, className, padding = 'p-4', onClick }) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleMouseDown = () => setIsPressed(true);
  const handleMouseUp = () => setIsPressed(false);
  const handleMouseLeave = () => setIsPressed(false);

  const shadowClass = isPressed ? 'shadow-neumorphic-inset' : 'shadow-neumorphic';

  return (
    <div
      className={`bg-neumorphic-bg rounded-2xl ${shadowClass} ${padding} ${className || ''}`}
      onClick={onClick}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      style={{ cursor: 'pointer', transition: 'box-shadow 0.2s ease-in-out' }}
    >
      {children}
    </div>
  );
};