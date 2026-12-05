# Verificación del proyecto

Fecha: 4 de diciembre de 2026. Entorno de preparación: Node.js 24.22.3, React 19.2.0, Vite 7.2.2.

`npm run build`: compilación correcta.
`npm test`: 8 pruebas de reglas aprobadas. Incluyen vacíos, espacios, límites, duplicados, edición, ID positivo, cursos, lectura corrupta y fallo de almacenamiento.

Las pruebas en navegador se documentan en RECORRIDO_NAVEGADOR.txt una vez concluidas. No confundir esta verificación en el entorno de preparación con una ejecución en el equipo Windows del aprendiz, que está pendiente.

Recorrido automatizado con Playwright y Chromium: 18 comprobaciones aprobadas sobre dist, incluyendo versión móvil 412 × 823. Se revisaron visualmente el resumen, estudiantes en escritorio y estudiantes en móvil. Sin errores JavaScript en el recorrido. npm audit --omit=dev: sin vulnerabilidades de dependencias de producción reportadas en esta verificación.
