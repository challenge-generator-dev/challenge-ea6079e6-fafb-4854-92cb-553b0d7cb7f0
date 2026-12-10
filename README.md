# Desarrollo de API REST para catálogo de productos

El sistema debe exponer un catálogo de productos a través de endpoints REST. Cada producto tiene un nombre, precio y stock. Los endpoints deben validar la entrada y manejar errores de manera centralizada.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construccion de APIs REST con Express |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Stack

- **Lenguaje:** TypeScript
- **Framework:** Express 4
- **Version:** Node.js 22

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `npm install --no-audit --no-fund && npm run build`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Definición de endpoints y validación básica

**Objetivo:** Definir los endpoints necesarios para el catálogo de productos y aplicar validación básica a las entradas.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Identificar los endpoints necesarios para el catálogo de productos.
- Aplicar validación básica a las entradas de los endpoints (nombre, precio, stock).
- Manejar errores de validación de manera centralizada.

**Entregable:** Documentación de los endpoints definidos y código que implementa la validación básica.

<details>
<summary>Pistas de conocimiento</summary>

- Considera los tipos de datos y formatos válidos para cada campo del producto.
- Piensa en cómo centralizar el manejo de errores para mantener el código DRY.

</details>

### Fase 2: Implementación de lógica de negocio

**Objetivo:** Implementar la lógica de negocio para el catálogo de productos, incluyendo la gestión del stock.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementar la lógica de negocio para la gestión de productos, incluyendo la actualización del stock.
- Asegurar que la lógica de negocio se integra correctamente con los endpoints definidos en la fase anterior.

**Entregable:** Código que implementa la lógica de negocio para el catálogo de productos.

<details>
<summary>Pistas de conocimiento</summary>

- Considera cómo manejar las transacciones para asegurar la consistencia del stock.
- Piensa en cómo integrar la lógica de negocio con los endpoints.

</details>

### Fase 3: Pruebas y manejo de errores

**Objetivo:** Implementar pruebas unitarias y asegurar un manejo robusto de errores en la API.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Escribir pruebas unitarias para los endpoints y la lógica de negocio.
- Asegurar que la API maneja correctamente los errores y devuelve respuestas adecuadas.

**Entregable:** Código de pruebas unitarias y API con manejo robusto de errores.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza Jest para escribir pruebas unitarias.
- Considera diferentes escenarios de error y cómo la API debe responder en cada caso.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son los endpoints REST y cómo se utilizan en este reto?
- **paraQueSirve**: ¿Para qué sirve la validación de entrada en los endpoints?
- **comoSeUsa**: ¿Cómo se integra la lógica de negocio con los endpoints en este reto?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir al construir una API REST y cómo se manejan en este reto?

## Criterios de Evaluacion

- Definición correcta de endpoints y aplicación de validación básica.
- Implementación de la lógica de negocio para la gestión de productos.
- Escrituras de pruebas unitarias y manejo robusto de errores en la API.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición de endpoints y validación básica | Validación y normalización de entradas HTTP en el núcleo | `src/application/validation/product-request-validator.ts:ProductRequestValidator` | El router registra GET /products, GET /products/:productId y PATCH /products/:productId/stock.; Las consultas, identificadores y ajustes inválidos producen ValidationError con detalles por campo antes de ejecutar la lógica de negocio.; Las rutas delegan en los puertos de validación y catálogo, y propagan los fallos asíncronos al middleware de errores. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Definición de endpoints y validación básica | Diseño de rutas REST y adaptación HTTP con Express | — | El router registra GET /products, GET /products/:productId y PATCH /products/:productId/stock.; Las consultas, identificadores y ajustes inválidos producen ValidationError con detalles por campo antes de ejecutar la lógica de negocio.; Las rutas delegan en los puertos de validación y catálogo, y propagan los fallos asíncronos al middleware de errores. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de lógica de negocio | Reglas de negocio de catálogo, disponibilidad, paginación y stock | `src/application/catalog/product-catalog-service.ts:ProductCatalogService` | El listado filtra por disponibilidad, ordena de forma determinista y pagina sin modificar el inventario almacenado.; La consulta de un producto inexistente produce ProductNotFoundError.; Un ajuste de stock se persiste únicamente cuando el inventario resultante no es negativo.; El repositorio en memoria queda detrás de ProductRepository y no contiene reglas de disponibilidad ni paginación. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de lógica de negocio | Implementación de un adaptador de persistencia en memoria detrás de un puerto | `src/adapters/outbound/persistence/in-memory-product-repository.ts:InMemoryProductRepository` | El listado filtra por disponibilidad, ordena de forma determinista y pagina sin modificar el inventario almacenado.; La consulta de un producto inexistente produce ProductNotFoundError.; Un ajuste de stock se persiste únicamente cuando el inventario resultante no es negativo.; El repositorio en memoria queda detrás de ProductRepository y no contiene reglas de disponibilidad ni paginación. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Pruebas y manejo de errores | Mapeo explícito de errores de dominio y entrada a problemas HTTP | `src/application/errors/http-error-problem-mapper.ts:mapErrorToHttpProblem` | ValidationError, ProductNotFoundError e InsufficientStockError se traducen respectivamente a respuestas 400, 404 y 409 con un cuerpo JSON consistente.; Un JSON mal formado se traduce a 400 y un error no controlado produce 500 sin exponer mensajes internos ni stack traces.; El middleware central registra el error original y delega en next cuando la respuesta ya comenzó.; La suite Jest cubre validador, servicio, repositorio, mapeador y middleware, incluidos sus casos de error y borde. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Pruebas y manejo de errores | Implementación de middleware centralizado de errores en Express | — | ValidationError, ProductNotFoundError e InsufficientStockError se traducen respectivamente a respuestas 400, 404 y 409 con un cuerpo JSON consistente.; Un JSON mal formado se traduce a 400 y un error no controlado produce 500 sin exponer mensajes internos ni stack traces.; El middleware central registra el error original y delega en next cuando la respuesta ya comenzó.; La suite Jest cubre validador, servicio, repositorio, mapeador y middleware, incluidos sus casos de error y borde. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
