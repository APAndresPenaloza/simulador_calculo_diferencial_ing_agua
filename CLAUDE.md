# Simulador de cálculo diferencial

Simulador de cálculo diferencial para el curso de Andrés en la USM, con un cuaderno que revisa
procedimientos. Andrés no es programador: explícale los cambios en español y sin jerga.

- Antes de cambiar algo, lee `.specify/memory/constitution.md` y `specs/001-simulador-calculo/plan.md`. Los
  comportamientos nuevos pasan por Spec Kit (`/speckit-specify` y las que siguen), en su propia carpeta de
  `specs/`.
- `npm test` revisa el motor, los módulos, los documentos y la página en un navegador. Debe pasar antes de
  subir a `main`, porque subir a `main` publica.
- Cada requisito `FR-xxx` de la especificación tiene al menos una prueba que lo nombra.
- Si cambias algo de `js/`, `css/` o `lib/`, corre `node pruebas/version.js` antes de subir.
- Qué debe traer un módulo está en `specs/001-simulador-calculo/contracts/modulo.md`.
- Un reto nuevo lleva `ck`, la misma respuesta por otro camino. Un error nuevo del cuaderno lleva su línea
  de prueba en `pruebas/motor.test.js`.

| Dónde | Qué hay |
| --- | --- |
| `js/calculo.js`, `js/analisis.js`, `js/conicas.js` | El motor: solo cuentas |
| `js/revisor.js`, `js/planteo.js`, `js/problemas.js`, `js/cuaderno.js` | El cuaderno y los problemas con texto |
| `js/modulos/`, `js/teoria/`, `js/estudio/` | Cada tema: simulación, fundamento y material de estudio |
| `js/intermedios.js`, `js/avanzados.js` | Retos por nivel |
| `js/verificacion.js` | Valores de referencia |
| `js/app.js`, `js/paginas.js`, `js/simulacro.js` | La página, sus herramientas y el examen |
| `pruebas/motor.test.js` | El motor y los módulos con valores al azar |
| `pruebas/especificacion.test.js` | Un requisito por prueba, y que los documentos digan la verdad |
| `pruebas/navegador.test.js` | Lo que solo se ve en un navegador |
