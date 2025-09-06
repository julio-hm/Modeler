import React from 'react';

const headerStyle: React.CSSProperties = {
  padding: '1rem',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: 'var(--main-bg-color)',
  // Sombra sutil para dar un efecto de relieve neumórfico
  boxShadow: 'var(--neumorphic-shadow)',
  width: '100%',
  boxSizing: 'border-box', // Asegura que el padding no afecte el ancho total
};

const logoStyle: React.CSSProperties = {
  height: '40px',
  // Opcional: aplicar un pequeño filtro de sombra al logo para integrarlo mejor
  // filter: 'drop-shadow(2px 2px 3px rgba(0,0,0,0.1))',
};

export const Header: React.FC = () => {
  return (
    <header style={headerStyle}>
      <img src="/logoBADI.png" alt="Bädi AI Logo" style={logoStyle} />
    </header>
  );
};