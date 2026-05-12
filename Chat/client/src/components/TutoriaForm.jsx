import React, { useState, useEffect } from 'react';

const TutoriaForm = ({ agregarTutoria, tutoriaEditar, actualizarTutoria, cancelarEdicion }) => {
  const [formulario, setFormulario] = useState({
    nombre: '',
    categoria: 'academica',
    objetivo: '',
    grupo: '',
    productoEsperado: '',
    fecha: '',
    estado: 'planeada'
  });

  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (tutoriaEditar) {
      setFormulario(tutoriaEditar);
    }
  }, [tutoriaEditar]);

  const categorias = [
    { valor: 'academica', etiqueta: 'Académica' },
    { valor: 'personal', etiqueta: 'Personal' },
    { valor: 'profesional', etiqueta: 'Profesional' },
    { valor: 'institucional', etiqueta: 'Institucional' }
  ];

  const estados = [
    { valor: 'planeada', etiqueta: 'Planeada' },
    { valor: 'realizada', etiqueta: 'Realizada' },
    { valor: 'seguimiento', etiqueta: 'En seguimiento' }
  ];

  const validarFormulario = () => {
    const nuevosErrores = {};
    
    if (!formulario.nombre.trim()) nuevosErrores.nombre = 'El nombre es obligatorio';
    if (!formulario.objetivo.trim()) nuevosErrores.objetivo = 'El objetivo es obligatorio';
    if (!formulario.grupo.trim()) nuevosErrores.grupo = 'El grupo es obligatorio';
    if (!formulario.productoEsperado.trim()) nuevosErrores.productoEsperado = 'El producto esperado es obligatorio';
    if (!formulario.fecha) nuevosErrores.fecha = 'La fecha es obligatoria';
    
    const fechaSeleccionada = new Date(formulario.fecha);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    if (fechaSeleccionada < hoy && formulario.estado === 'planeada') {
      nuevosErrores.fecha = 'La fecha no puede ser anterior a hoy para actividades planeadas';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setFormulario(prev => ({ ...prev, [name]: value }));
    if (errores[name]) {
      setErrores(prev => ({ ...prev, [name]: '' }));
    }
  };

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (!validarFormulario()) return;

    if (tutoriaEditar) {
      actualizarTutoria(formulario);
    } else {
      agregarTutoria(formulario);
    }

    setFormulario({
      nombre: '',
      categoria: 'academica',
      objetivo: '',
      grupo: '',
      productoEsperado: '',
      fecha: '',
      estado: 'planeada'
    });
  };

  return (
    <div className="formulario-contenedor">
      <h2>{tutoriaEditar ? '✏️ Editar Actividad' : '➕ Nueva Actividad de Tutoría'}</h2>
      
      <form onSubmit={manejarEnvio} className="formulario-tutoria">
        <div className="grupo-campo">
          <label htmlFor="nombre">Nombre de la actividad *</label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formulario.nombre}
            onChange={manejarCambio}
            placeholder="Ej: Taller de matemáticas"
            className={errores.nombre ? 'error' : ''}
          />
          {errores.nombre && <span className="mensaje-error">{errores.nombre}</span>}
        </div>

        <div className="grupo-campo">
          <label htmlFor="categoria">Categoría *</label>
          <select id="categoria" name="categoria" value={formulario.categoria} onChange={manejarCambio}>
            {categorias.map(cat => (
              <option key={cat.valor} value={cat.valor}>{cat.etiqueta}</option>
            ))}
          </select>
        </div>

        <div className="grupo-campo">
          <label htmlFor="objetivo">Objetivo *</label>
          <textarea
            id="objetivo"
            name="objetivo"
            value={formulario.objetivo}
            onChange={manejarCambio}
            placeholder="Propósito formativo de la actividad"
            rows="3"
            className={errores.objetivo ? 'error' : ''}
          />
          {errores.objetivo && <span className="mensaje-error">{errores.objetivo}</span>}
        </div>

        <div className="grupo-campo">
          <label htmlFor="grupo">Grupo *</label>
          <input
            type="text"
            id="grupo"
            name="grupo"
            value={formulario.grupo}
            onChange={manejarCambio}
            placeholder="Ej: II-603"
            className={errores.grupo ? 'error' : ''}
          />
          {errores.grupo && <span className="mensaje-error">{errores.grupo}</span>}
        </div>

        <div className="grupo-campo">
          <label htmlFor="productoEsperado">Producto esperado *</label>
          <input
            type="text"
            id="productoEsperado"
            name="productoEsperado"
            value={formulario.productoEsperado}
            onChange={manejarCambio}
            placeholder="Evidencia que entregarán los estudiantes"
            className={errores.productoEsperado ? 'error' : ''}
          />
          {errores.productoEsperado && <span className="mensaje-error">{errores.productoEsperado}</span>}
        </div>

        <div className="grupo-campo">
          <label htmlFor="fecha">Fecha de aplicación *</label>
          <input
            type="date"
            id="fecha"
            name="fecha"
            value={formulario.fecha}
            onChange={manejarCambio}
            className={errores.fecha ? 'error' : ''}
          />
          {errores.fecha && <span className="mensaje-error">{errores.fecha}</span>}
        </div>

        <div className="grupo-campo">
          <label htmlFor="estado">Estado *</label>
          <select id="estado" name="estado" value={formulario.estado} onChange={manejarCambio}>
            {estados.map(est => (
              <option key={est.valor} value={est.valor}>{est.etiqueta}</option>
            ))}
          </select>
        </div>

        <div className="botones-formulario">
          <button type="submit" className="btn-primario">
            {tutoriaEditar ? '💾 Actualizar' : '✅ Registrar'}
          </button>
          {tutoriaEditar && (
            <button type="button" className="btn-secundario" onClick={cancelarEdicion}>
              ❌ Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TutoriaForm;