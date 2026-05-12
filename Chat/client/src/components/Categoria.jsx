import React from 'react';

const Categoria = ({ categoria }) => {
  const configuracion = {
    academica: { color: 'insignia-academica', texto: 'Académica', icono: '📚' },
    personal: { color: 'insignia-personal', texto: 'Personal', icono: '👤' },
    profesional: { color: 'insignia-profesional', texto: 'Profesional', icono: '💼' },
    institucional: { color: 'insignia-institucional', texto: 'Institucional', icono: '🏛️' }
  };

  const config = configuracion[categoria] || configuracion.academica;

  return (
    <span className={`insignia ${config.color}`}>
      {config.icono} {config.texto}
    </span>
  );
};

export default Categoria;