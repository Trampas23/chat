import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TutoriaForm from './components/TutoriaForm';
import TutoriaList from './components/TutoriaList';
import Modal from './components/Modal';
import './styles.css';

function App() {
  const [tutorias, setTutorias] = useState(() => {
    const guardadas = localStorage.getItem('tutorias');
    return guardadas ? JSON.parse(guardadas) : [];
  });

  const [tutoriaEditar, setTutoriaEditar] = useState(null);
  const [modalConfig, setModalConfig] = useState({
    visible: false,
    titulo: '',
    mensaje: '',
    tipo: 'confirmacion',
    onConfirmar: () => {}
  });

  useEffect(() => {
    localStorage.setItem('tutorias', JSON.stringify(tutorias));
  }, [tutorias]);

  const generarId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  };

  const agregarTutoria = (tutoria) => {
    const nuevaTutoria = {
      ...tutoria,
      id: generarId(),
      fechaRegistro: new Date().toISOString()
    };
    setTutorias(prev => [...prev, nuevaTutoria]);
    mostrarModal('Éxito', 'Actividad registrada correctamente', 'info');
  };

  const actualizarTutoria = (tutoriaActualizada) => {
    setTutorias(prev => 
      prev.map(t => t.id === tutoriaActualizada.id ? tutoriaActualizada : t)
    );
    setTutoriaEditar(null);
    mostrarModal('Éxito', 'Actividad actualizada correctamente', 'info');
  };

  const eliminarTutoria = (id) => {
    mostrarModal(
      '⚠️ Confirmar eliminación',
      '¿Estás seguro de que deseas eliminar esta actividad? Esta acción no se puede deshacer.',
      'confirmacion',
      () => {
        setTutorias(prev => prev.filter(t => t.id !== id));
        setModalConfig(prev => ({ ...prev, visible: false }));
        mostrarModal('Eliminado', 'Actividad eliminada correctamente', 'info');
      }
    );
  };

  const editarTutoria = (tutoria) => {
    setTutoriaEditar(tutoria);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelarEdicion = () => {
    setTutoriaEditar(null);
  };

  const mostrarModal = (titulo, mensaje, tipo = 'confirmacion', onConfirmar = () => {}) => {
    setModalConfig({
      visible: true,
      titulo,
      mensaje,
      tipo,
      onConfirmar
    });
  };

  const cerrarModal = () => {
    setModalConfig(prev => ({ ...prev, visible: false }));
  };

  return (
    <div className="App">
      <Header />
      
      <main className="contenedor-principal">
        <section className="seccion-formulario">
          <TutoriaForm
            agregarTutoria={agregarTutoria}
            tutoriaEditar={tutoriaEditar}
            actualizarTutoria={actualizarTutoria}
            cancelarEdicion={cancelarEdicion}
          />
        </section>

        <section className="seccion-lista">
          <TutoriaList
            tutorias={tutorias}
            onEditar={editarTutoria}
            onEliminar={eliminarTutoria}
          />
        </section>
      </main>

      <Modal
        visible={modalConfig.visible}
        titulo={modalConfig.titulo}
        mensaje={modalConfig.mensaje}
        tipo={modalConfig.tipo}
        onConfirmar={modalConfig.onConfirmar}
        onCancelar={cerrarModal}
      />

      <footer className="pie-pagina">
        <p>© TESSFP - Tecnologías Emergentes para el Desarrollo de Software | Caso de Estudio 3</p>
      </footer>
    </div>
  );
}

export default App;