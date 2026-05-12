import React, { useState } from 'react';
import TutoriaCard from './TutoriaCard';

const TutoriaList = ({ tutorias, onEditar, onEliminar }) => {
  const [filtroCategoria, setFiltroCategoria] = useState('todas');
  const [filtroEstado, setFiltroEstado] = useState('todos');

  const tutoriasFiltradas = tutorias.filter(tutoria => {
    const cumpleCategoria = filtroCategoria === 'todas' || tutoria.categoria === filtroCategoria;
    const cumpleEstado = filtroEstado === 'todos' || tutoria.estado === filtroEstado;
    return cumpleCategoria && cumpleEstado;
  });

  const obtenerConteoPorEstado = () => {
    return {
      planeada: tutorias.filter(t => t.estado === 'planeada').length,
      realizada: tutorias.filter(t => t.estado === 'realizada').length,
      seguimiento: tutorias.filter(t => t.estado === 'seguimiento').length
    };
  };

  const conteo = obtenerConteoPorEstado();

  return (
    <div className="lista-tutorias-contenedor">
      <div className="filtros">
        <h2>📋 Actividades Registradas</h2>
        
        <div className="controles-filtro">
          <div className="filtro-grupo">
            <label>Categoría:</label>
            <select 
              value={filtroCategoria} 
              onChange={(e) => setFiltroCategoria(e.target.value)}
            >
              <option value="todas">Todas</option>
              <option value="academica">Académica</option>
              <option value="personal">Personal</option>
              <option value="profesional">Profesional</option>
              <option value="institucional">Institucional</option>
            </select>
          </div>

          <div className="filtro-grupo">
            <label>Estado:</label>
            <select 
              value={filtroEstado} 
              onChange={(e) => setFiltroEstado(e.target.value)}
            >
              <option value="todos">Todos</option>
              <option value="planeada">Planeada</option>
              <option value="realizada">Realizada</option>
              <option value="seguimiento">En seguimiento</option>
            </select>
          </div>
        </div>
      </div>

      <div className="resumen-estadisticas">
        <div className="estadistica">
          <span className="numero">{tutorias.length}</span>
          <span className="etiqueta">Total</span>
        </div>
        <div className="estadistica estado-planeada">
          <span className="numero">{conteo.planeada}</span>
          <span className="etiqueta">Planeadas</span>
        </div>
        <div className="estadistica estado-realizada">
          <span className="numero">{conteo.realizada}</span>
          <span className="etiqueta">Realizadas</span>
        </div>
        <div className="estadistica estado-seguimiento">
          <span className="numero">{conteo.seguimiento}</span>
          <span className="etiqueta">Seguimiento</span>
        </div>
      </div>

      {tutoriasFiltradas.length === 0 ? (
        <div className="sin-tutorias">
          <p>📭 No hay actividades registradas con los filtros seleccionados.</p>
        </div>
      ) : (
        <div className="grid-tutorias">
          {tutoriasFiltradas.map(tutoria => (
            <TutoriaCard
              key={tutoria.id}
              tutoria={tutoria}
              onEditar={onEditar}
              onEliminar={onEliminar}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TutoriaList;