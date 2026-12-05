import React from 'react';
import { useState } from 'react';
import { FormularioEstudiante, BuscadorEstudiantes, TablaEstudiantes } from '../components/Estudiantes.jsx';
import { TituloPagina, MensajeEstado, ConfirmacionEliminar } from '../components/Controles.jsx';
import { validarEstudiante, guardarRegistro, idValido } from '../services/academico.js';
export default function PaginaEstudiantes({ estudiantes, onActualizar }) {
  const [seleccion, setSeleccion] = useState(null), [borrando,setBorrando] = useState(null);
  const [errores,setErrores] = useState({}), [mensaje,setMensaje] = useState(null), [revision,setRevision] = useState(0);
  function cancelar() { setSeleccion(null); setErrores({}); setRevision(n => n+1); }
  function editar(e) { setSeleccion(e); setErrores({}); setBorrando(null); setMensaje(null); setRevision(n=>n+1); document.getElementById('documento')?.focus(); }
  function guardar(datos) {
    const fallos = validarEstudiante(datos, estudiantes, seleccion?.id ?? null); setErrores(fallos);
    if (Object.keys(fallos).length) { setMensaje({ tipo:'error', texto:'Revisa los campos señalados antes de guardar.' }); return; }
    if (!onActualizar(guardarRegistro(estudiantes, datos, seleccion?.id ?? null))) return;
    setMensaje({ tipo:'exito', texto: seleccion ? 'Estudiante actualizado correctamente.' : 'Estudiante creado correctamente.' }); cancelar();
  }
  function buscar(id) {
    if (!idValido(id)) { setMensaje({tipo:'error',texto:'El ID debe ser un número entero mayor o igual que 1.'}); return; }
    const encontrado = estudiantes.find(e=>e.id===Number(id));
    if (!encontrado) { setMensaje({tipo:'error',texto:'Estudiante no encontrado. Revisa el ID e intenta de nuevo.'}); return; }
    editar(encontrado); setMensaje({tipo:'exito',texto:'Estudiante encontrado. Puedes editar sus datos.'});
  }
  return <><TituloPagina numero="01" titulo="Estudiantes" descripcion="Registro y consulta de estudiantes por curso."><span className="contador">{estudiantes.length} registros</span></TituloPagina><MensajeEstado mensaje={mensaje}/>{borrando && <ConfirmacionEliminar registro={borrando} onCancelar={()=>{setBorrando(null);setMensaje({tipo:'exito',texto:'Eliminación cancelada. El registro se conserva.'});}} onConfirmar={()=>{if(onActualizar(estudiantes.filter(e=>e.id!==borrando.id))){setBorrando(null);cancelar();setMensaje({tipo:'exito',texto:'Estudiante eliminado correctamente.'});}}}/>}
  <div className="gestion-grid"><FormularioEstudiante key={revision} inicial={seleccion} errores={errores} onGuardar={guardar} onCancelar={cancelar}/><section className="panel listado"><div className="cabecera-panel"><h2>Estudiantes registrados</h2><span className="punto" aria-hidden="true"/></div><BuscadorEstudiantes onBuscar={buscar} onLimpiar={()=>{cancelar();setMensaje(null);}}/><TablaEstudiantes estudiantes={estudiantes} onEditar={editar} onEliminar={e=>{setBorrando(e);setMensaje(null);window.scrollTo({top:0,behavior:'smooth'});}}/></section></div></>;
}
