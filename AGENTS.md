# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Desarrollo de API REST para catálogo de productos**.

| | |
|---|---|
| Tema | Construccion de APIs REST con Express |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | hexagonal/clean con dominio y puertos en el núcleo, casos de uso en aplicación, adaptadores HTTP y de persistencia, composition root y middleware centralizado de errores |
| Tiempo estimado | 8 horas |

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- express 4.22.3
- tsx 4.23.15
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Definición de endpoints y validación básica**: Documentación de los endpoints definidos y código que implementa la validación básica.
- **Fase 2 — Implementación de lógica de negocio**: Código que implementa la lógica de negocio para el catálogo de productos.
- **Fase 3 — Pruebas y manejo de errores**: Código de pruebas unitarias y API con manejo robusto de errores.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/application/validation/product-request-validator.ts` — La pieza p1 (Validación y normalización de entradas HTTP en el núcleo, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/catalog/product-catalog-service.ts` — La pieza p3 (Reglas de negocio de catálogo, disponibilidad, paginación y stock, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/adapters/outbound/persistence/in-memory-product-repository.ts` — La pieza p4 (Implementación de un adaptador de persistencia en memoria detrás de un puerto, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/errors/http-error-problem-mapper.ts` — La pieza p5 (Mapeo explícito de errores de dominio y entrada a problemas HTTP, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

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

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Referencias colgando (3)

Salieron de un analisis estatico del codigo que SI esta en el repo. Cada una rompe la compilacion:

- [ ] `src/main.ts` — `Response.json`
      Se invoca `json` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- [ ] `src/adapters/inbound/http/product-http-adapter.ts` — `Response.json`
      Se invoca `json` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- [ ] `src/adapters/inbound/http/error-http-adapter.ts` — `Response.json`
      Se invoca `json` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

### Presentes (31)

- `package.json`
- `tsconfig.json`
- `src/config/env.ts`
- `src/domain/models/product.ts`
- `src/domain/models/product-list-query.ts`
- `src/domain/models/product-page.ts`
- `src/domain/models/stock-adjustment.ts`
- `src/domain/models/product-draft.ts`
- `src/application/validation/product-request-validator.ts`
- `src/application/catalog/product-catalog-service.ts`
- `src/adapters/outbound/persistence/in-memory-product-repository.ts`
- `src/application/errors/http-error-problem-mapper.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/acceptance/f3.test.ts`
- `src/domain/models/http-problem.ts`
- `src/domain/errors/validation-error.ts`
- `src/domain/errors/product-not-found-error.ts`
- `src/domain/errors/insufficient-stock-error.ts`
- `src/domain/ports/product-repository.ts`
- `src/domain/ports/product-request-validation.ts`
- `src/domain/ports/product-catalog.ts`
- `src/domain/ports/http-error-mapper.ts`
- `src/domain/ports/error-logger.ts`
- `src/adapters/inbound/http/dto/product-request.dto.ts`
- `src/main.ts`
- `src/adapters/inbound/http/product-http-adapter.ts`
- `src/adapters/inbound/http/error-http-adapter.ts`
- `src/adapters/inbound/http/console-error-logger.ts`
- `src/app.ts`
- `src/server.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/config` (presente)
- `src/domain` (presente)
- `src/domain/models` (presente)
- `src/domain/errors` (presente)
- `src/domain/ports` (presente)
- `src/application` (presente)
- `src/application/validation` (presente)
- `src/application/catalog` (presente)
- `src/application/errors` (presente)
- `src/adapters` (presente)
- `src/adapters/inbound` (presente)
- `src/adapters/inbound/http` (presente)
- `src/adapters/inbound/http/dto` (presente)
- `src/adapters/outbound` (presente)
- `src/adapters/outbound/persistence` (presente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **hexagonal/clean con dominio y puertos en el núcleo, casos de uso en aplicación, adaptadores HTTP y de persistencia, composition root y middleware centralizado de errores**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: Construir endpoints REST con validacion y manejo de errores
- Mision: Exponer el catalogo de productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
