# Trazabilidad de la evidencia

## Artefactos de referencia disponibles

- Capturas del módulo de estudiantes de las evidencias AA2 y AA3 aportadas en la conversación: formulario a la izquierda, listado a la derecha, colores verdes, documento/nombre/curso, búsqueda por ID, acciones de edición y confirmación de eliminación.
- Documento AA4-EV02 de definición de componentes: fuente para responsabilidades y contratos del módulo.
- Operaciones realizadas por el aprendiz en AA3-EV02: registro, duplicados, búsqueda, actualización, cancelación, eliminación y validaciones.

No se adjuntaron diagramas originales de clases o casos de uso. Este archivo no afirma haberlos revisado. Las siguientes historias describen el alcance implementado y permiten compararlo con los artefactos disponibles.

| Historia | Criterio | Implementación |
| --- | --- | --- |
| HU01 Registrar | Documento, nombre y curso obligatorios; documento único | FormularioEstudiante, validarEstudiante |
| HU02 Consultar | Tabla visible y búsqueda por ID positivo | BuscadorEstudiantes, TablaEstudiantes |
| HU03 Actualizar | Conserva ID y actualiza datos | PaginaEstudiantes, guardarRegistro |
| HU04 Eliminar | Confirmación y cancelación explícitas | ConfirmacionEliminar |
| HU05 Validar | Límites 30/100/40, espacios, duplicados y mensajes | Controles, academico.js |
| HU06 Navegar | Resumen, estudiantes, cursos y clase; atrás y enlaces | App con navegación hash |
| HU07 Organizar cursos | Nombre/grado obligatorios y catálogo sin nombres repetidos | PaginaCursos |

## Correspondencia con el prototipo

Se mantienen formulario y listado de estudiantes, campos y búsqueda por ID. La confirmación identifica al estudiante. El diseño se adapta a móvil con menú plegable y tabla desplazable dentro de su región. Se mejora el error de ID inexistente con un mensaje dentro de la página. Se incorporan resumen y ejercicios de clase como pantallas nuevas, sin atribuirlas a prototipos aprobados que no se adjuntaron.

## Decisiones de codificación

Componentes PascalCase, funciones y variables camelCase; dos espacios de sangría; imports por módulo; reglas puras separadas; comentarios para decisiones. No se ejecutan guardados como efectos de renderizado. El estado compartido reside en App; los borradores pertenecen a los formularios. Las salidas se comunican con callbacks.

React escapa el texto interpolado. Los errores de localStorage no anuncian un guardado exitoso. Si hay datos corruptos no se sobrescriben automáticamente. No se simula seguridad por roles ni servidor.

## Límites de esta versión

Cursos admite alta y edición; no eliminación. Estudiantes acepta curso escrito como el módulo anterior. Las calificaciones y el acceso institucional no se implementan en esta entrega. Se usa almacenamiento local para demostrar la interacción front-end; no es una base de datos multiusuario.
