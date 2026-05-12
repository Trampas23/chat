import React from 'react';
import Categoria from './Categoria';

const TutoriaCard = ({ tutoria, onEditar, onEliminar }) => {
  const formatearFecha = (fechaString) => {
    const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(fechaString).toLocaleDateString('es-ES', opciones);
  };

  const obtenerColorEstado = (estado) => {
    switch (estado) {
      case 'planeada': return 'estado-planeada';
      case 'realizada': return 'estado-realizada';
      case 'seguimiento': return 'estado-seguimiento';
      default: return '';
    }
  };

  const obtenerTextoEstado = (estado) => {
    switch (estado) {
      case 'planeada': return 'Planeada';
      case 'realizada': return 'Realizada';
      case 'seguimiento': return 'En seguimiento';
      default: return estado;
    }
  };

  return (
    <div className="tarjeta-tutoria">
      <div className="tarjeta-encabezado">
        <h3>{tutoria.nombre}</h3>
        <Categoria categoria={tutoria.categoria} />
      </div>
      
      <div className="tarjeta-cuerpo">
        <p><strong>🎯 Objetivo:</strong> {tutoria.objetivo}</p>
        <p><strong>👥 Grupo:</strong> {tutoria.grupo}</p>
        <p><strong>📦 Producto:</strong> {tutoria.productoEsperado}</p>
        <p><strong>📅 Fecha:</strong> {formatearFecha(tutoria.fecha)}</p>
      </div>

      <div className="tarjeta-pie">
        <span className={`estado ${obtenerColorEstado(tutoria.estado)}`}>
          {obtenerTextoEstado(tutoria.estado)}
        </span>
        
        <div className="acciones-tarjeta">
          <button 
            className="btn-accion btn-editar" 
            onClick={() => onEditar(tutoria)}
            title="Editar"
          >
            ✏️
          </button>
          <button 
            className="btn-accion btn-eliminar" 
            onClick={() => onEliminar(tutoria.id)}
            title="Eliminar"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default TutoriaCard;