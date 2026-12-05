import React from 'react';
import { useState } from 'react';
import { CampoFormulario } from './Controles.jsx';
export function FormularioEstudiante({ inicial, errores, onGuardar, onCancelar }) {
  const [datos, setDatos] = useState(inicial ?? { documento: '', nombre: '', curso: '' });
  function cambiar(campo, valor) { setDatos(prev => ({ ...prev, [campo]: valor })); }
  return <section className="panel formulario"><p className="eyebrow">DATOS ACADÉMICOS</p><h2>{inicial ? 'Editar estudiante' : 'Registrar estudiante'}</h2><form onSubmit={e => { e.preventDefault(); onGuardar(datos); }} noValidate>
    <CampoFormulario id="documento" etiqueta="Documento" value={datos.documento} onChange={e => cambiar('documento',e.target.value)} error={errores.documento} required maxLength={30} autoComplete="off"/>
    <CampoFormulario id="nombre" etiqueta="Nombre completo" value={datos.nombre} onChange={e => cambiar('nombre',e.target.value)} error={errores.nombre} required maxLength={100} autoComplete="name"/>
    <CampoFormulario id="curso" etiqueta="Curso" value={datos.curso} onChange={e => cambiar('curso',e.target.value)} error={errores.curso} required maxLength={40} placeholder="Ej. 6A"/>
    <button type="submit">{inicial ? 'Guardar cambios' : 'Guardar estudiante'}</button>{inicial && <button type="button" className="texto" onClick={onCancelar}>Cancelar edición</button>}
  </form><p className="nota">Todos los campos son obligatorios.</p></section>;
}
export function BuscadorEstudiantes({ onBuscar, onLimpiar }) {
  const [id, setId] = useState('');
  return <form className="busqueda" onSubmit={e => { e.preventDefault(); onBuscar(id); }} noValidate><label htmlFor="buscar-id">Buscar por ID para editar</label><div><input id="buscar-id" type="number" min="1" step="1" value={id} onChange={e => setId(e.target.value)} placeholder="ID del estudiante"/><button type="submit">Buscar</button><button type="button" className="texto" onClick={() => { setId(''); onLimpiar(); }}>Limpiar</button></div></form>;
}
export function TablaEstudiantes({ estudiantes, onEditar, onEliminar }) {
  if (!estudiantes.length) return <div className="vacio"><span className="simbolo" aria-hidden="true">＋</span><h3>El primer registro empieza aquí</h3><p>Todavía no hay estudiantes registrados.<br/>Completa el formulario para comenzar.</p></div>;
  return <div className="tabla-scroll" tabIndex="0" role="region" aria-label="Listado de estudiantes"><table><caption className="sr-only">Estudiantes registrados y sus acciones</caption><thead><tr>{['ID','Documento','Nombre','Curso','Acciones'].map(t => <th key={t} scope="col">{t}</th>)}</tr></thead><tbody>{estudiantes.map(e => <tr key={e.id}><td>{e.id}</td><td>{e.documento}</td><td>{e.nombre}</td><td><span className="etiqueta">{e.curso}</span></td><td className="acciones-fila"><button className="texto" onClick={() => onEditar(e)}>Editar<span className="sr-only"> {e.nombre}</span></button><button className="texto rojo" onClick={() => onEliminar(e)}>Eliminar<span className="sr-only"> {e.nombre}</span></button></td></tr>)}</tbody></table></div>;
}
