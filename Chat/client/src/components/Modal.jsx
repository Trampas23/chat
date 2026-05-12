import React from 'react';

const Modal = ({ visible, titulo, mensaje, onConfirmar, onCancelar, tipo = 'confirmacion' }) => {
  if (!visible) return null;

  return (
    <div className="modal-overlay" onClick={onCancelar}>
      <div className="modal-contenido" onClick={(e) => e.stopPropagation()}>
        <div className="modal-encabezado">
          <h3>{titulo}</h3>
        </div>
        
        <div className="modal-cuerpo">
          <p>{mensaje}</p>
        </div>

        <div className="modal-pie">
          {tipo === 'confirmacion' ? (
            <>
              <button className="btn-primario" onClick={onConfirmar}>
                ✅ Confirmar
              </button>
              <button className="btn-secundario" onClick={onCancelar}>
                ❌ Cancelar
              </button>
            </>
          ) : (
            <button className="btn-primario" onClick={onCancelar}>
              Aceptar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;