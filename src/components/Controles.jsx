import React from 'react';
export function CampoFormulario({ etiqueta, id, error, ...props }) {
  return <div className="campo"><label htmlFor={id}>{etiqueta}</label><input id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props}/>{error && <small className="error" id={`${id}-error`}>{error}</small>}</div>;
}
export function MensajeEstado({ mensaje }) {
  return mensaje ? <div className={`mensaje ${mensaje.tipo}`} role={mensaje.tipo === 'error' ? 'alert' : 'status'}>{mensaje.texto}</div> : null;
}
export function ConfirmacionEliminar({ registro, onConfirmar, onCancelar }) {
  // Una sección visible facilita confirmar y cancelar también con teclado.
  return <section className="confirmacion" aria-labelledby="confirmacion-titulo"><h3 id="confirmacion-titulo">Confirmar eliminación</h3><p>Se eliminará a <strong>{registro.nombre}</strong>. Esta acción no se puede deshacer.</p><div className="acciones"><button className="peligro" onClick={onConfirmar}>Eliminar estudiante</button><button className="secundario" onClick={onCancelar}>Cancelar eliminación</button></div></section>;
}
export function TituloPagina({ numero, titulo, descripcion, children }) {
  return <header className="titulo-pagina"><div><p className="eyebrow">EDUGES PRO / {numero}</p><h1>{titulo}</h1><p className="descripcion">{descripcion}</p></div>{children}</header>;
}
