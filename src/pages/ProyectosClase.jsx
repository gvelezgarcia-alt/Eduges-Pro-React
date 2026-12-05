import React from 'react';
import { useState } from 'react';
import { CampoFormulario, TituloPagina } from '../components/Controles.jsx';
export default function ProyectosClase(){
  const [total,setTotal]=useState(0), [nombre,setNombre]=useState('');
  return <><TituloPagina numero="03" titulo="Proyectos de clase" descripcion="Dos ejercicios de componentes, estado y eventos en React."/><div className="ejercicios"><section className="panel"><span className="etiqueta">EJERCICIO 01 · ESTADO</span><h2>Contador de participación</h2><p>Un componente funcional utiliza useState y onClick para actualizar el valor.</p><output className="numero-grande" aria-live="polite">{total}</output><div className="acciones"><button onClick={()=>setTotal(n=>n+1)}>Sumar participación</button><button className="secundario" onClick={()=>setTotal(0)}>Reiniciar contador</button></div></section><section className="panel"><span className="etiqueta">EJERCICIO 02 · JSX Y EVENTOS</span><h2>Vista previa del nombre</h2><p>Un campo controlado comunica sus cambios a una vista previa. El texto se muestra escapado por React.</p><CampoFormulario id="nombre-ejemplo" etiqueta="Escribe un nombre" value={nombre} maxLength={100} onChange={e=>setNombre(e.target.value)}/><p className="preview" aria-live="polite">{nombre.trim()?`Hola, ${nombre.trim()}.`:'La vista previa aparecerá aquí.'}</p></section></div></>;
}
