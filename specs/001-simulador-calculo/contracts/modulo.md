# Contract: un módulo

Cada archivo de `js/modulos/` registra un tema con `CALC.modulo({ … })`. La página arma sola los controles,
los resultados, las pestañas, el simulacro y el mapa del curso con estos campos. `pruebas/motor.test.js`
comprueba que se cumplan.

## Lo que se ve y se calcula

| Campo | Qué es | Obligatorio |
| --- | --- | --- |
| `id` | Minúsculas, números y guion. Es la dirección del módulo, así que no se cambia después de publicado | sí |
| `grupo`, `unidad`, `orden` | En qué parte del curso va. `grupo` es `s1`, `s2`, `s3`, `agua` o `comp`; `unidad`, de `U1` a `U6` | sí |
| `corto`, `titulo` | El nombre en el menú y en la página | sí |
| `idea`, `ojo` | Lo que debe quedar claro y el error más común | sí |
| `controles` | Las entradas: `id`, `et` (etiqueta), `un` (unidad), `min`, `max`, `paso`, `ini`; o `tipo` `lista`, `texto` o `si` | sí |
| `escenarios` | Casos de ejemplo: nombre y valores. Todos dentro del rango de sus controles | sí |
| `calcular(p)` | Recibe los valores y devuelve el resultado, sin tocar la página. Si no tienen sentido, lanza un error que diga en español qué cambiar | sí |
| `resultados(r, p)`, `modelo(r, p)`, `viendo(r, p)` | Las lecturas, las ecuaciones con los números puestos y qué se está viendo | sí |
| `revision(r, p)`, `grafica(r, p)`, `panel`, `escena` | Criterios que cumple o no, gráficas, botones propios y escena 3D | no |

## Lo que se estudia

Va en archivos aparte, con el mismo `id` del módulo.

| Dónde | Qué trae | Obligatorio |
| --- | --- | --- |
| `js/teoria/` | `teoria`, `supuestos`, `preguntas` con respuesta y `fuentes` | sí |
| `js/estudio/` | `quiz` (cinco preguntas, cuatro opciones, la primera es la correcta), `resuelto`, `sim` y `claves` | sí |
| `js/estudio/experimentos.js` | `practica`: materiales, pasos y una hoja que calcula | no |
| `js/intermedios.js`, `js/avanzados.js` | Retos `BAS`, `INT` y avanzados; `ck` es la misma respuesta por otro camino | sí |

## Reglas

- El rango de un control llega hasta donde vale la ecuación.
- Un caso de `casos` compara un cálculo con un valor de fuera: `que`, `calc`, `ref`, `tol` y `fuente`.
  Repetir la misma fórmula no cuenta.
- Ningún texto que se ve puede quedar vacío, con `NaN` ni con `undefined`.
- Un `id` no puede llamarse igual que un elemento de la página: el navegador bajaría al abrirlo.
