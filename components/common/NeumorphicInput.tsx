import React from 'react';

interface NeumorphicInputProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
}

export const NeumorphicInput: React.FC<NeumorphicInputProps> = ({ className, ...props }) => {
  const style: React.CSSProperties = {
    width: '100%',
    border: 'none',
    outline: 'none',
    borderRadius: '12px',
    padding: '12px 16px',
    backgroundColor: 'var(--background-color)',
    boxShadow: 'var(--neumorphic-shadow-inset)',
    color: 'var(--text-color)',
    resize: 'none',
  };

  return (
    <textarea style={style} className={className} {...props} />
  );
};