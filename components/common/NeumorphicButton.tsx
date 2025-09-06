import React, { useState } from 'react';

interface NeumorphicButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  active?: boolean;
}

export const NeumorphicButton: React.FC<NeumorphicButtonProps> = ({ children, className, active, ...props }) => {
  const [isPressed, setIsPressed] = useState(false);

  const activeClasses = active ? 'shadow-neumorphic-inset text-neumorphic-accent' : 'shadow-neumorphic';
  const pressedClasses = isPressed ? 'shadow-neumorphic-inset' : 'shadow-neumorphic';

  return (
    <button 
      className={`bg-neumorphic-bg rounded-xl border-none cursor-pointer transition-all duration-200 p-3 font-semibold ${active ? activeClasses : pressedClasses} ${className}`}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      {...props}
    >
      {children}
    </button>
  );
};