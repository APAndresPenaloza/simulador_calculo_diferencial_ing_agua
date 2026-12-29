# Simulador de cálculo diferencial Constitution

## Core Principles

### I. Ningún número a ojo (NO NEGOCIABLE)

- Todo resultado, ejemplo, respuesta de un reto o cifra de un texto DEBE salir del motor de cálculo o de una
  fuente citada.
- Cada ecuación nueva DEBE traer una comprobación que no salga de este código: SymPy, NumPy, un ejercicio
  clásico o una cuenta por otro camino.
- El motor son funciones puras, separadas de la página, para probarlas sin navegador.

Razón: un simulador de clase con un error enseña el error.

### II. Se dice qué es real y qué es un modelo

- Cada afirmación de la teoría DEBE tener su fuente en la bibliografía, en APA 7.
- Cada módulo muestra sus supuestos y hasta dónde vale.
- Los tanques, ríos, redes y municipios de los ejemplos son inventados, y el README lo dice.
- Los límites de diseño que se citan como norma son los de la Resolución 0330 de 2017.

### III. Se abre y funciona

- El simulador DEBE abrir con doble clic en `index.html`, sin instalar, compilar ni montar un servidor.
- NUNCA pide nada a otros sitios: todo va en `lib/`, con su licencia.
- Publicado, DEBE abrir sin conexión después de la primera visita y caber en la pantalla de un celular.

### IV. Sigue el programa del curso

- Cada módulo declara su unidad del programa de Cálculo Diferencial Aplicado (41090209).
- El seguimiento 1 evalúa las unidades 1 y 2; el 2, las unidades 3 y 4; el 3, las unidades 5 y 6.
- Lo que está fuera del programa se ofrece como complementario y NUNCA sale en el simulacro de un
  seguimiento.
- Los textos van en español, con coma decimal y en registro universitario.

### V. Lo del estudiante es del estudiante

- El avance y los datos que escribe se guardan solo en su navegador.
- El simulador NUNCA pide una cuenta ni envía datos.

### VI. Lo simple primero

- Una biblioteca nueva solo entra si el plan explica por qué no basta con lo que ya hay.
- Cada dato vive en un solo sitio: la bibliografía, en `js/biblio.js`; el curso y los autores, en
  `js/proyecto.js`.

## Restricciones técnicas

- HTML, CSS y JavaScript que el navegador abre tal cual. Las escenas usan Three.js r147, incluido en `lib/`.
- Se publica con GitHub Pages desde la rama `main`.
- Los archivos se enlazan con `?v=…`, que sale de su contenido. Después de cambiar algo de `js/`, `css/` o
  `lib/` se renueva con `node pruebas/version.js`.

## Flujo de desarrollo

- Un comportamiento nuevo pasa por `/speckit-specify`, `/speckit-plan`, `/speckit-tasks` y
  `/speckit-implement`, en ese orden, en una carpeta nueva de `specs/`.
- Corregir un error no necesita otra especificación: se corrige lo que esté mal, el código o el requisito, y
  se agrega la prueba que lo habría detectado.
- Cada requisito `FR-xxx` DEBE tener al menos una prueba que lo nombre.
- `npm test` DEBE pasar antes de subir a `main`, porque subir a `main` publica la página.
- Los títulos de las plantillas de Spec Kit se dejan en inglés para que sus comandos los reconozcan.

## Governance

- Esta constitución manda sobre cualquier otro documento del repositorio.
- Las enmiendas las aprueba Andrés y se registran subiendo la versión: MAYOR si se quita o redefine un
  principio, MENOR si se agrega uno, PARCHE si solo se aclara el texto.
- Todo plan incluye la sección "Constitution Check" y explica cualquier excepción.

**Version**: 1.0.0 | **Ratified**: 2026-12-29 | **Last Amended**: 2026-12-29
