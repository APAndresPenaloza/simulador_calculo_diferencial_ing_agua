# Implementation Plan: Simulador de cálculo diferencial

**Branch**: `001-simulador-calculo` | **Date**: 2026-12-29 | **Spec**: [spec.md](./spec.md)

## Summary

El simulador es una página que calcula todo en el navegador. Un motor simbólico lee la función, la deriva
con reglas exactas y arma los pasos; un revisor juzga lo que escribe el estudiante. Este plan describe cómo
está hecho y agrega lo que faltaba para vigilarlo: una prueba por requisito, incluidas las que necesitan un
navegador.

## Technical Context

**Language/Version**: JavaScript, HTML y CSS sin compilar. Node.js 22 o superior, solo para las pruebas

**Primary Dependencies**: Three.js r147 y MathLive (el editor de ecuaciones), incluidas en `lib/`. Ninguna
que instalar

**Storage**: el almacenamiento del navegador de cada estudiante. No hay servidor

**Testing**: `node --test`. Las pruebas de navegador usan Playwright si está instalado; si no, se saltan

**Target Platform**: navegadores actuales, en computador y celular; con 3D o sin él

**Project Type**: sitio web estático, publicado con GitHub Pages

**Performance Goals**: al mover un control, el resultado cambia sin espera. Medido en Node.js, el módulo más
lento (teoremas) tarda 0,1 s; casi todos, menos de 0,05 s

**Constraints**: sin conexión después de la primera visita (FR-014) y sin pedir nada a otros sitios (FR-013)

**Scale/Scope**: 47 módulos: 27 del programa, 11 de aplicaciones al agua y 9 complementarios

## Constitution Check

| Principio | Cómo se cumple |
| --- | --- |
| I. Ningún número a ojo | `js/verificacion.js` compara con SymPy, NumPy y ejercicios clásicos (FR-004), y cada reto trae otra cuenta (FR-021) |
| II. Real o modelo | Cada módulo trae `supuestos` y `fuentes`, y una prueba exige que existan (FR-008) |
| III. Se abre y funciona | Pruebas de copia local, sin conexión, sin 3D y en celular (FR-013, FR-014, FR-016, FR-017) |
| IV. Programa del curso | El seguimiento sale de la `unidad` de cada módulo, y una prueba lo comprueba (FR-009) |
| V. Del estudiante | Ningún archivo usa la red; solo la copia sin conexión la pide, y al mismo sitio (FR-015) |
| VI. Lo simple primero | Dos bibliotecas, las dos para algo que no conviene escribir a mano: el 3D y el editor de ecuaciones |

Revisado antes de investigar y después de diseñar: cumple, sin excepciones.

## Project Structure

### Documentation (this feature)

```text
specs/001-simulador-calculo/
├── spec.md
├── plan.md              # Este archivo
├── research.md          # Decisiones que se conservan y por qué
├── data-model.md        # Qué es un módulo, un reto, un simulacro y el avance
├── contracts/
│   └── modulo.md        # Qué debe traer un módulo para que la página lo muestre
├── quickstart.md        # Cómo comprobarlo
├── checklists/
│   └── requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
index.html               # La página
js/calculo.js            # Motor: lee funciones, deriva y arma los pasos
js/analisis.js           # Motor: límites, raíces, asíntotas, extremos, Taylor
js/conicas.js            # Motor: elementos y clasificación de cónicas
js/revisor.js            # Juzga cada línea y reconoce el error
js/planteo.js, js/problemas.js   # Problemas con texto: revisión, enunciados y dibujos
js/cuaderno.js           # La página del cuaderno
js/modulos/              # Un archivo por tema
js/teoria/               # Fundamento, supuestos, preguntas de análisis y fuentes
js/estudio/              # Preguntas de teoría, problemas resueltos y experimentos
js/intermedios.js, js/avanzados.js   # Retos por nivel, con su otra cuenta
js/verificacion.js       # Valores de referencia
js/simulacro.js          # Examen por seguimientos
js/paginas.js, js/recorridos.js, js/glosario.js, js/biblio.js
js/escena3d.js, js/graficas.js, js/pizarra.js, js/tex.js, js/app.js, js/estudio.js, js/formato.js
css/estilos.css
sw.js, app.webmanifest   # Uso sin conexión e instalación en el celular
lib/                     # Three.js, MathLive, tipografías e iconos, con sus licencias
pruebas/                 # Motor, especificación, navegador y versión de los archivos
```

**Structure Decision**: un archivo por módulo y el motor aparte. Así se agrega un tema sin tocar la página,
y las cuentas se prueban sin abrir un navegador.

## Complexity Tracking

Sin excepciones a la constitución.
