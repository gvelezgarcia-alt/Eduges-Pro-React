// Reglas puras: se comparten entre la interfaz y las pruebas de dominio.
export function validarEstudiante(datos, estudiantes = [], id = null) {
  const errores = {};
  for (const [campo, limite] of [['documento', 30], ['nombre', 100], ['curso', 40]]) {
    if (!datos[campo]?.trim()) errores[campo] = 'Este campo es obligatorio.';
    else if (datos[campo].trim().length > limite) errores[campo] = `Máximo ${limite} caracteres.`;
  }
  if (estudiantes.some(e => e.id !== id && e.documento.toLocaleLowerCase('es') === datos.documento?.trim().toLocaleLowerCase('es'))) {
    errores.documento = 'El documento ya está registrado.';
  }
  return errores;
}
export function validarCurso(datos, cursos = [], id = null) {
  const errores = {};
  for (const [campo, limite] of [['nombre', 40], ['grado', 30]]) {
    if (!datos[campo]?.trim()) errores[campo] = 'Este campo es obligatorio.';
    else if (datos[campo].trim().length > limite) errores[campo] = `Máximo ${limite} caracteres.`;
  }
  if (cursos.some(c => c.id !== id && c.nombre.toLocaleLowerCase('es') === datos.nombre?.trim().toLocaleLowerCase('es'))) errores.nombre = 'El curso ya existe.';
  return errores;
}
export function idValido(valor) { return /^[1-9]\d*$/.test(String(valor)) && Number.isSafeInteger(Number(valor)); }
export function guardarRegistro(lista, datos, id = null) {
  const limpio = Object.fromEntries(Object.entries(datos).map(([k,v]) => [k, typeof v === 'string' ? v.trim() : v]));
  return id === null ? [...lista, { ...limpio, id: Math.max(0, ...lista.map(e => e.id)) + 1 }]
    : lista.map(e => e.id === id ? { ...limpio, id } : e);
}
const clave = 'eduges-react-aa4-v1';
export const datosVacios = () => ({ estudiantes: [], cursos: [] });
// El almacenamiento es local a este navegador; no se simula una conexión a API.
export function cargarDatos(storage = localStorage) {
  const raw = storage.getItem(clave);
  if (!raw) return datosVacios();
  const datos = JSON.parse(raw);
  for (const [coleccion, campos] of [['estudiantes',['documento','nombre','curso']],['cursos',['nombre','grado']]]) {
    if (!Array.isArray(datos[coleccion])) throw new Error('Formato de almacenamiento no reconocido.');
    const ids = new Set();
    for (const item of datos[coleccion]) {
      if (!item || !idValido(item.id) || ids.has(item.id) || campos.some(c => typeof item[c] !== 'string')) throw new Error('Hay registros locales no válidos.');
      ids.add(item.id);
    }
  }
  return datos;
}
export function persistirDatos(datos, storage = localStorage) { storage.setItem(clave, JSON.stringify(datos)); }
