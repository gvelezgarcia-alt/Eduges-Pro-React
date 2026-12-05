# Eduges Pro React

Evidencia GA7-220501096-AA4-EV03. Componente front-end del proyecto formativo y proyectos de clase.

Aprendiz: Gisfredo Vélez García. Ficha 3186704. Instructor: Alexander Atehortua.

## Ejecución sencilla en Windows

1. Instalar Node.js 22.12 o superior, si no está instalado.
2. Extraer todo el ZIP a una carpeta normal.
3. Abrir `iniciar.bat` y mantener la consola abierta.
4. Entrar a http://localhost:5173 . Para detener, Ctrl+C.

La compilación `dist` está incluida: no necesita descargar dependencias para esta forma de ejecución. No abrir index.html con doble clic ni con Live Server.

## Desarrollo y pruebas

En la carpeta del proyecto: `npm ci`, `npm run dev`. Vite muestra la dirección local. Para generar dist: `npm run build`. Pruebas de reglas: `npm test`.

## Alcance

Aplicación React con JSX, componentes funcionales y navegación por hash. Incluye resumen, gestión de estudiantes (crear, consultar, editar y eliminar con confirmación), catálogo de cursos (crear y editar), y dos ejercicios de clase (contador y campo con vista previa).

Conserva el flujo y el estilo verde del prototipo de estudiantes anterior. El menú y el resumen amplían esa pantalla. La trazabilidad está en docs/TRAZABILIDAD.md.

Los datos de prueba se guardan en localStorage, clave `eduges-react-aa4-v1`. Permanecen en el mismo navegador y origen al recargar; borrar datos del navegador los elimina. No se comparten entre equipos. Usar únicamente registros ficticios. No incluye API, autenticación, autorización ni calificaciones. Esas integraciones quedan para las evidencias de servicios y la evolución del proyecto.

La versión AA4-EV02 define componentes de mayor alcance. Esta evidencia implementa los de estudiantes, navegación, mensajes y cursos; acceso y calificaciones siguen planificados, no se representan como operativos.

## Archivos

- src/components: formulario, buscador, tabla, controles y confirmación.
- src/pages: estudiantes, cursos y proyectos de clase.
- src/services: reglas y almacenamiento local.
- src/App.jsx: composición, navegación y datos compartidos.
- tests: pruebas de reglas del dominio.
- docs: decisiones, trazabilidad y resultados de pruebas.
- package-lock.json: dependencias fijadas.
- dist: compilación para ejecutar con server.mjs.
- .git: historial local para continuar el versionamiento.

## Publicación del repositorio pendiente

El proyecto ya tiene un repositorio Git local. Antes de entregar en Zajuna hay que publicarlo en GitHub y reemplazar el contenido de ENLACE_REPOSITORIO.txt con la dirección real. No se incluye una URL inventada.

Crear en GitHub un repositorio vacío, por ejemplo `Eduges-Pro-React`. Copiar la dirección HTTPS real que muestre GitHub. Desde PowerShell en esta carpeta:

    git remote add origin DIRECCION_HTTPS_REAL
    git push -u origin main

Después escribir la URL web real en ENLACE_REPOSITORIO.txt, ejecutar `git add ENLACE_REPOSITORIO.txt`, `git commit -m "docs: agrega enlace del repositorio React"` y `git push`. Comprimir nuevamente la carpeta sin node_modules, manteniendo el nombre Gisfredo_VelezGarcia_AA4_EV03.zip.

## Referencias técnicas

https://react.dev/learn/build-a-react-app-from-scratch
https://react.dev/learn/sharing-state-between-components
https://react.dev/reference/react/useState
https://vite.dev/guide/
