# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/application/validation/product-request-validator.ts` — La pieza p1 (Validación y normalización de entradas HTTP en el núcleo, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/catalog/product-catalog-service.ts` — La pieza p3 (Reglas de negocio de catálogo, disponibilidad, paginación y stock, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/adapters/outbound/persistence/in-memory-product-repository.ts` — La pieza p4 (Implementación de un adaptador de persistencia en memoria detrás de un puerto, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/errors/http-error-problem-mapper.ts` — La pieza p5 (Mapeo explícito de errores de dominio y entrada a problemas HTTP, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Referencias colgando en el codigo que si esta

Cada una rompe la compilacion:

- `src/main.ts` — `Response.json`: Se invoca `json` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- `src/adapters/inbound/http/product-http-adapter.ts` — `Response.json`: Se invoca `json` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- `src/adapters/inbound/http/error-http-adapter.ts` — `Response.json`: Se invoca `json` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
Construir endpoints REST con validacion y manejo de errores

### Misión / candidato
Exponer el catalogo de productos

### Reto
- Tema: Construccion de APIs REST con Express
- Seniority: advanced-l2
- Tipo: practical
- Título: Desarrollo de API REST para catálogo de productos
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Definición de endpoints y validación básica — objetivo: Definir los endpoints necesarios para el catálogo de productos y aplicar validación básica a las entradas. — entregable (NO resolver): Documentación de los endpoints definidos y código que implementa la validación básica.
- Fase 2: Implementación de lógica de negocio — objetivo: Implementar la lógica de negocio para el catálogo de productos, incluyendo la gestión del stock. — entregable (NO resolver): Código que implementa la lógica de negocio para el catálogo de productos.
- Fase 3: Pruebas y manejo de errores — objetivo: Implementar pruebas unitarias y asegurar un manejo robusto de errores en la API. — entregable (NO resolver): Código de pruebas unitarias y API con manejo robusto de errores.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "express": "4.22.3",
    "tsx": "4.23.15"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/config/env.ts ===
export type NodeEnvironment = "development" | "test" | "production";
export type LogLevel = "debug" | "info" | "warn" | "error";

export interface AppEnvironment {
  readonly port: number;
  readonly host: string;
  readonly nodeEnv: NodeEnvironment;
  readonly logLevel: LogLevel;
}

export class EnvironmentValidationError extends Error {
  readonly variableName: string;

  constructor(variableName: string, reason: string) {
    super(`Configuración inválida para ${variableName}: ${reason}`);
    this.name = "EnvironmentValidationError";
    this.variableName = variableName;
  }
}

const DEFAULT_PORT = 3000;
const DEFAULT_HOST = "127.0.0.1";
const DEFAULT_NODE_ENV: NodeEnvironment = "development";
const DEFAULT_LOG_LEVEL: LogLevel = "info";

function readText(source: NodeJS.ProcessEnv, name: string, fallback: string): string {
  const rawValue = source[name];
  if (rawValue === undefined || rawValue.trim() === "") {
    return fallback;
  }
  return rawValue.trim();
}

function readPort(source: NodeJS.ProcessEnv): number {
  const rawValue = source.PORT;
  if (rawValue === undefined || rawValue.trim() === "") {
    return DEFAULT_PORT;
  }

  const port = Number(rawValue);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new EnvironmentValidationError("PORT", "debe ser un entero entre 1 y 65535");
  }
  return port;
}

function readHost(source: NodeJS.ProcessEnv): string {
  const host = readText(source, "HOST", DEFAULT_HOST);
  if (host.length > 255 || /\s/.test(host)) {
    throw new EnvironmentValidationError("HOST", "debe ser un nombre de host o dirección válida");
  }
  return host;
}

function readNodeEnvironment(source: NodeJS.ProcessEnv): NodeEnvironment {
  const value = readText(source, "NODE_ENV", DEFAULT_NODE_ENV);
  if (value === "development" || value === "test" || value === "production") {
    return value;
  }
  throw new EnvironmentValidationError(
    "NODE_ENV",
    "debe ser development, test o production",
  );
}

function readLogLevel(source: NodeJS.ProcessEnv): LogLevel {
  const value = readText(source, "LOG_LEVEL", DEFAULT_LOG_LEVEL).toLowerCase();
  if (value === "debug" || value === "info" || value === "warn" || value === "error") {
    return value;
  }
  throw new EnvironmentValidationError(
    "LOG_LEVEL",
    "debe ser debug, info, warn o error",
  );
}

export function loadEnvironment(source: NodeJS.ProcessEnv = process.env): AppEnvironment {
  const environment: AppEnvironment = {
    port: readPort(source),
    host: readHost(source),
    nodeEnv: readNodeEnvironment(source),
    logLevel: readLogLevel(source),
  };

  return Object.freeze(environment);
}

export const loadEnv = loadEnvironment;
export const environment = loadEnvironment();
export const env = environment;
export const config = environment;

export default environment;

// === ARCHIVO: src/domain/models/product.ts ===
export interface ProductProps {
  id: number;
  name: string;
  price: number;
  stock: number;
}

export class Product {
  readonly id: number;
  readonly name: string;
  readonly price: number;
  readonly stock: number;

  constructor(props: ProductProps);
  constructor(id: number, name: string, price: number, stock: number);
  constructor(
    idOrProps: number | ProductProps,
    name?: string,
    price?: number,
    stock?: number,
  ) {
    if (typeof idOrProps === "number") {
      this.id = idOrProps;
      this.name = name ?? "";
      this.price = price ?? 0;
      this.stock = stock ?? 0;
      return;
    }

    this.id = idOrProps.id;
    this.name = idOrProps.name;
    this.price = idOrProps.price;
    this.stock = idOrProps.stock;
  }

  static from(props: ProductProps): Product {
    return new Product(props);
  }

  static create(props: ProductProps): Product {
    assertValidProduct(props);
    return new Product({
      id: props.id,
      name: props.name.trim(),
      price: props.price,
      stock: props.stock,
    });
  }
}

export function assertValidProduct(product: ProductProps): void {
  if (!Number.isSafeInteger(product.id) || product.id <= 0) {
    throw new RangeError("El identificador del producto debe ser un entero positivo");
  }

  if (typeof product.name !== "string" || product.name.trim().length === 0) {
    throw new TypeError("El nombre del producto es obligatorio");
  }

  if (!Number.isFinite(product.price) || product.price < 0) {
    throw new RangeError("El precio del producto debe ser un número mayor o igual que cero");
  }

  if (!Number.isSafeInteger(product.stock) || product.stock < 0) {
    throw new RangeError("El stock del producto debe ser un entero mayor o igual que cero");
  }
}

export function cloneProduct(product: Product): Product {
  return new Product({
    id: product.id,
    name: product.name,
    price: product.price,
    stock: product.stock,
  });
}

export function hasAvailableStock(product: Product): boolean {
  return product.stock > 0;
}

// === ARCHIVO: src/domain/models/product-list-query.ts ===
export const DEFAULT_PRODUCT_PAGE = 1;
export const DEFAULT_PRODUCT_PAGE_SIZE = 10;
export const MAX_PRODUCT_PAGE_SIZE = 100;

export interface ProductListQueryProps {
  page: number;
  pageSize: number;
  availableOnly: boolean;
}

export type ProductListQueryInput = Partial<ProductListQueryProps>;

export class ProductListQuery {
  readonly page: number;
  readonly pageSize: number;
  readonly availableOnly: boolean;

  constructor();
  constructor(props: ProductListQueryInput);
  constructor(page: number, pageSize?: number, availableOnly?: boolean);
  constructor(
    pageOrProps: number | ProductListQueryInput = DEFAULT_PRODUCT_PAGE,
    pageSize: number = DEFAULT_PRODUCT_PAGE_SIZE,
    availableOnly: boolean = false,
  ) {
    const input: ProductListQueryInput =
      typeof pageOrProps === "number"
        ? { page: pageOrProps, pageSize, availableOnly }
        : pageOrProps;

    this.page = normalizePage(input.page);
    this.pageSize = normalizePageSize(input.pageSize);
    this.availableOnly = input.availableOnly === true;
  }

  static from(props?: ProductListQueryInput): ProductListQuery;
  static from(page: number, pageSize?: number, availableOnly?: boolean): ProductListQuery;
  static from(
    pageOrProps?: number | ProductListQueryInput,
    pageSize?: number,
    availableOnly?: boolean,
  ): ProductListQuery {
    if (typeof pageOrProps === "number") {
      return new ProductListQuery(pageOrProps, pageSize, availableOnly);
    }
    return new ProductListQuery(pageOrProps ?? {});
  }

  static create(props: ProductListQueryInput = {}): ProductListQuery {
    return new ProductListQuery(props);
  }
}

export function normalizePage(value: number | undefined): number {
  if (value === undefined || !Number.isSafeInteger(value) || value < 1) {
    return DEFAULT_PRODUCT_PAGE;
  }
  return value;
}

export function normalizePageSize(value: number | undefined): number {
  if (value === undefined || !Number.isSafeInteger(value) || value < 1) {
    return DEFAULT_PRODUCT_PAGE_SIZE;
  }
  return Math.min(value, MAX_PRODUCT_PAGE_SIZE);
}

export function createProductListQuery(
  input: ProductListQueryInput = {},
): ProductListQuery {
  return new ProductListQuery({
    page: normalizePage(input.page),
    pageSize: normalizePageSize(input.pageSize),
    availableOnly: input.availableOnly === true,
  });
}

// === ARCHIVO: src/domain/models/product-page.ts ===
import { Product } from "./product";
import { ProductListQuery } from "./product-list-query";

export interface ProductPageProps {
  items: readonly Product[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages?: number;
}

export class ProductPage {
  readonly items: Product[];
  readonly page: number;
  readonly pageSize: number;
  readonly totalItems: number;
  readonly totalPages: number;

  constructor(props: ProductPageProps);
  constructor(
    items: readonly Product[],
    page: number,
    pageSize: number,
    totalItems: number,
    totalPages?: number,
  );
  constructor(
    propsOrItems: ProductPageProps | readonly Product[],
    page?: number,
    pageSize?: number,
    totalItems?: number,
    totalPages?: number,
  ) {
    const props: ProductPageProps = Array.isArray(propsOrItems)
      ? {
          items: propsOrItems,
          page: page ?? 1,
          pageSize: pageSize ?? 1,
          totalItems: totalItems ?? propsOrItems.length,
          totalPages,
        }
      : (propsOrItems as ProductPageProps);

    this.page = normalizePositiveInteger(props.page, 1);
    this.pageSize = normalizePositiveInteger(props.pageSize, 1);
    this.totalItems = normalizeNonNegativeInteger(props.totalItems, 0);
    this.totalPages =
      props.totalPages === undefined
        ? calculateTotalPages(this.totalItems, this.pageSize)
        : normalizeNonNegativeInteger(props.totalPages, 0);
    this.items = props.items.map((item) => new Product(item));
  }

  static from(props: ProductPageProps): ProductPage {
    return new ProductPage(props);
  }
}

export function calculateTotalPages(totalItems: number, pageSize: number): number {
  if (totalItems <= 0 || pageSize <= 0) {
    return 0;
  }
  return Math.ceil(totalItems / pageSize);
}

export function createProductPage(
  items: readonly Product[],
  query: Pick<ProductListQuery, "page" | "pageSize">,
  totalItems: number,
): ProductPage {
  return new ProductPage({
    items,
    page: query.page,
    pageSize: query.pageSize,
    totalItems,
    totalPages: calculateTotalPages(totalItems, query.pageSize),
  });
}

export function paginateProducts(
  products: readonly Product[],
  query: Pick<ProductListQuery, "page" | "pageSize">,
): ProductPage {
  const start = (query.page - 1) * query.pageSize;
  const items = products.slice(start, start + query.pageSize);
  return createProductPage(items, query, products.length);
}

function normalizePositiveInteger(value: number, fallback: number): number {
  return Number.isSafeInteger(value) && value > 0 ? value : fallback;
}

function normalizeNonNegativeInteger(value: number, fallback: number): number {
  return Number.isSafeInteger(value) && value >= 0 ? value : fallback;
}

// === ARCHIVO: src/domain/models/stock-adjustment.ts ===
export interface StockAdjustmentProps {
  delta: number;
}

export class StockAdjustment {
  readonly delta: number;

  constructor(delta: number);
  constructor(props: StockAdjustmentProps);
  constructor(deltaOrProps: number | StockAdjustmentProps) {
    this.delta = typeof deltaOrProps === "number" ? deltaOrProps : deltaOrProps.delta;
  }

  static from(delta: number): StockAdjustment {
    return new StockAdjustment(delta);
  }

  static create(delta: number): StockAdjustment {
    assertValidStockDelta(delta);
    return new StockAdjustment(delta);
  }
}

export function assertValidStockDelta(delta: number): void {
  if (!Number.isSafeInteger(delta)) {
    throw new RangeError("El ajuste de stock debe ser un número entero");
  }
}

export function isStockIncrease(adjustment: StockAdjustment): boolean {
  return adjustment.delta > 0;
}

export function isStockDecrease(adjustment: StockAdjustment): boolean {
  return adjustment.delta < 0;
}

export function projectStockAfterAdjustment(
  currentStock: number,
  adjustment: StockAdjustment,
): number {
  if (!Number.isSafeInteger(currentStock) || currentStock < 0) {
    throw new RangeError("El stock actual debe ser un entero mayor o igual que cero");
  }

  assertValidStockDelta(adjustment.delta);
  const projectedStock = currentStock + adjustment.delta;

  if (!Number.isSafeInteger(projectedStock) || projectedStock < 0) {
    throw new RangeError("El ajuste produciría un stock negativo o fuera del rango permitido");
  }

  return projectedStock;
}

// === ARCHIVO: src/domain/models/product-draft.ts ===
import { Product } from "./product";

export interface ProductDraftProps {
  name: string;
  price: number;
  stock: number;
}

export class ProductDraft {
  readonly name: string;
  readonly price: number;
  readonly stock: number;

  constructor(props: ProductDraftProps);
  constructor(name: string, price: number, stock: number);
  constructor(
    nameOrProps: string | ProductDraftProps,
    price?: number,
    stock?: number,
  ) {
    if (typeof nameOrProps === "string") {
      this.name = nameOrProps;
      this.price = price ?? 0;
      this.stock = stock ?? 0;
      return;
    }

    this.name = nameOrProps.name;
    this.price = nameOrProps.price;
    this.stock = nameOrProps.stock;
  }

  static from(props: ProductDraftProps): ProductDraft {
    return new ProductDraft(props);
  }

  static create(props: ProductDraftProps): ProductDraft {
    assertValidProductDraft(props);
    return new ProductDraft({
      name: props.name.trim(),
      price: props.price,
      stock: props.stock,
    });
  }
}

export function assertValidProductDraft(draft: ProductDraftProps): void {
  if (typeof draft.name !== "string" || draft.name.trim().length === 0) {
    throw new TypeError("El nombre del producto es obligatorio");
  }

  if (!Number.isFinite(draft.price) || draft.price < 0) {
    throw new RangeError("El precio debe ser un número mayor o igual que cero");
  }

  if (!Number.isSafeInteger(draft.stock) || draft.stock < 0) {
    throw new RangeError("El stock debe ser un entero mayor o igual que cero");
  }
}

export function materializeProduct(draft: ProductDraft, id: number): Product {
  return Product.create({
    id,
    name: draft.name,
    price: draft.price,
    stock: draft.stock,
  });
}

export function cloneProductDraft(draft: ProductDraft): ProductDraft {
  return new ProductDraft({
    name: draft.name,
    price: draft.price,
    stock: draft.stock,
  });
}

// === ARCHIVO: src/application/validation/product-request-validator.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ValidationError } from "../../domain/errors/validation-error";
import { FieldError } from "../../domain/models/http-problem";
import { ProductDraft } from "../../domain/models/product-draft";
import { ProductListQuery } from "../../domain/models/product-list-query";
import { StockAdjustment } from "../../domain/models/stock-adjustment";
import { ProductRequestValidation } from "../../domain/ports/product-request-validation";

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 100;
const MAX_STOCK_ADJUSTMENT_DELTA = 1_000_000;

type UnknownRecord = Record<string, unknown>;

/**
 * Validador de núcleo del catálogo. Trabaja con datos crudos de la frontera
 * HTTP y entrega modelos del dominio ya normalizados, sin conocer Express ni
 * el mecanismo de persistencia.
 */
export class ProductRequestValidator
  implements Pick<ProductRequestValidation, "validateListQuery" | "validateProductId" | "validateStockAdjustment">
{
  validateListQuery(query: unknown): ProductListQuery {
    throw new Error('TODO(reto): validateListQuery');
  }

  validateProductId(value: unknown): string {
    throw new Error('TODO(reto): validateProductId');
  }

  validateCreateProduct(body: unknown): ProductDraft {
    throw new Error('TODO(reto): validateCreateProduct');
  }

  validateUpdateProduct(body: unknown): ProductDraft {
    throw new Error('TODO(reto): validateUpdateProduct');
  }

  validateStockAdjustment(body: unknown): StockAdjustment {
    throw new Error('TODO(reto): validateStockAdjustment');
  }

  private parseInteger(
    raw: unknown,
    field: string,
    fallback: number,
    min: number,
    max: number,
    details: FieldError[],
  ): number {
    throw new Error('TODO(reto): parseInteger');
  }

  private parseBoolean(raw: unknown, field: string, details: FieldError[]): boolean {
    throw new Error('TODO(reto): parseBoolean');
  }
}

function toRecord(value: unknown): UnknownRecord {
  if (typeof value === "object" && value !== null && !Array.isArray(value)) {
    return value as UnknownRecord;
  }
  return {};
}

// === ARCHIVO: src/application/catalog/product-catalog-service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { InsufficientStockError } from "../../domain/errors/insufficient-stock-error";
import { ProductNotFoundError } from "../../domain/errors/product-not-found-error";
import { ProductDraft } from "../../domain/models/product-draft";
import { ProductListQuery } from "../../domain/models/product-list-query";
import { ProductPage, paginateProducts } from "../../domain/models/product-page";
import { Product, hasAvailableStock } from "../../domain/models/product";
import { ProductCatalog } from "../../domain/ports/product-catalog";
import { ProductRepository } from "../../domain/ports/product-repository";

type CatalogRepository = Pick<ProductRepository, "findAll" | "findById" | "save"> & {
  nextIdentity?: () => Promise<number>;
  create?: (product: Product) => Promise<Product>;
  deleteById?: (productId: string) => Promise<Product | null>;
};

/**
 * Caso de uso del catálogo. Orquesta reglas de disponibilidad, paginación y
 * stock usando únicamente los puertos del dominio; no conoce HTTP ni el
 * almacenamiento concreto.
 */
export class ProductCatalogService
  implements Pick<ProductCatalog, "listProducts" | "getProduct" | "changeStock">
{
  constructor(private readonly productRepository: CatalogRepository) {}

  async listProducts(query: ProductListQuery): Promise<ProductPage> {
    throw new Error('TODO(reto): listProducts');
  }

  async getProduct(productId: string): Promise<Product> {
    throw new Error('TODO(reto): getProduct');
  }

  async changeStock(productId: string, delta: number): Promise<Product> {
    throw new Error('TODO(reto): changeStock');
  }

  async createProduct(draft: ProductDraft): Promise<Product> {
    throw new Error('TODO(reto): createProduct');
  }

  async replaceProduct(productId: string, draft: ProductDraft): Promise<Product> {
    throw new Error('TODO(reto): replaceProduct');
  }

  async deleteProduct(productId: string): Promise<Product> {
    throw new Error('TODO(reto): deleteProduct');
  }

  private requireCrudRepository(): CatalogRepository {
    throw new Error('TODO(reto): requireCrudRepository');
  }
}

// === ARCHIVO: src/adapters/outbound/persistence/in-memory-product-repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductNotFoundError } from "../../../domain/errors/product-not-found-error";
import { Product, cloneProduct } from "../../../domain/models/product";
import { ProductRepository } from "../../../domain/ports/product-repository";

/**
 * Adaptador de persistencia en memoria. Mantiene la semilla bajo control del
 * adaptador y entrega copias en cada lectura para que los consumidores no
 * puedan mutar el inventario almacenado.
 */
export class InMemoryProductRepository
  implements Pick<ProductRepository, "findAll" | "findById" | "save">
{
  private readonly products = new Map<number, Product>();

  constructor(seed: readonly Product[] = []) {
    for (const product of seed) {
      this.products.set(product.id, cloneProduct(product));
    }
  }

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async findById(productId: string | number): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async save(product: Product): Promise<Product> {
    throw new Error('TODO(reto): save');
  }

  async nextIdentity(): Promise<number> {
    throw new Error('TODO(reto): nextIdentity');
  }

  async create(product: Product): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async deleteById(productId: string | number): Promise<Product | null> {
    throw new Error('TODO(reto): deleteById');
  }

  private resolveKey(productId: string | number): number | undefined {
    throw new Error('TODO(reto): resolveKey');
  }
}

// === ARCHIVO: src/application/errors/http-error-problem-mapper.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { InsufficientStockError } from "../../domain/errors/insufficient-stock-error";
import { ProductNotFoundError } from "../../domain/errors/product-not-found-error";
import { ValidationError } from "../../domain/errors/validation-error";
import { FieldError, HttpProblem } from "../../domain/models/http-problem";
import type { HttpErrorMapper } from "../../domain/ports/http-error-mapper";

const VALIDATION_MESSAGE = "La solicitud contiene datos inválidos.";
const PRODUCT_NOT_FOUND_MESSAGE = "El producto solicitado no existe.";
const INSUFFICIENT_STOCK_MESSAGE =
  "No hay stock suficiente para completar la operación.";
const INVALID_JSON_MESSAGE =
  "El cuerpo de la solicitud no contiene un JSON válido.";
const INTERNAL_ERROR_MESSAGE =
  "Ocurrió un error interno. Inténtalo de nuevo más tarde.";

export function mapErrorToHttpProblem(error: unknown): HttpProblem {
  throw new Error('TODO(reto): mapErrorToHttpProblem');
}

export class HttpErrorProblemMapper {
  constructor(..._dependencies: unknown[]) {}

  map(error: unknown): HttpProblem {
    return mapErrorToHttpProblem(error);
  }

  mapError(error: unknown): HttpProblem {
    return mapErrorToHttpProblem(error);
  }

  toHttpProblem(error: unknown): HttpProblem {
    return mapErrorToHttpProblem(error);
  }

  mapToHttpProblem(error: unknown): HttpProblem {
    return mapErrorToHttpProblem(error);
  }

  mapToProblem(error: unknown): HttpProblem {
    return mapErrorToHttpProblem(error);
  }

  mapErrorToHttpProblem(error: unknown): HttpProblem {
    throw new Error('TODO(reto): mapErrorToHttpProblem');
  }

  handle(error: unknown): HttpProblem {
    return mapErrorToHttpProblem(error);
  }
}

export type HttpErrorMapperPort = HttpErrorMapper;

export const httpErrorProblemMapper = Object.assign(
  (error: unknown): HttpProblem => mapErrorToHttpProblem(error),
  {
    map: mapErrorToHttpProblem,
    mapError: mapErrorToHttpProblem,
    toHttpProblem: mapErrorToHttpProblem,
    mapToHttpProblem: mapErrorToHttpProblem,
    mapToProblem: mapErrorToHttpProblem,
    mapErrorToHttpProblem,
    handle: mapErrorToHttpProblem,
  },
);

export const httpErrorMapper = httpErrorProblemMapper;

export function createHttpErrorProblemMapper(): HttpErrorProblemMapper {
  return new HttpErrorProblemMapper();
}

export default httpErrorProblemMapper;

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null
    ? (value as Record<string, unknown>)
    : null;
}

function hasErrorName(error: unknown, expectedName: string): boolean {
  const record = asRecord(error);
  return record !== null && record.name === expectedName;
}

function extractPublicFieldErrors(error: unknown): FieldError[] {
  const record = asRecord(error);
  if (record === null) {
    return [];
  }

  const rawDetails = record.details ?? record.fieldErrors ?? record.errors;
  if (!Array.isArray(rawDetails)) {
    return [];
  }

  const details: FieldError[] = [];
  for (const candidate of rawDetails) {
    const detail = asRecord(candidate);
    if (
      detail !== null &&
      typeof detail.field === "string" &&
      typeof detail.message === "string"
    ) {
      details.push({
        field: detail.field,
        message: detail.message,
      });
    }
  }

  return details;
}

function isMalformedJsonError(error: unknown): boolean {
  if (
    !(error instanceof SyntaxError) &&
    !hasErrorName(error, "SyntaxError")
  ) {
    return false;
  }

  const record = asRecord(error);
  if (record === null) {
    return false;
  }

  const status =
    typeof record.status === "number" ? record.status : record.statusCode;

  return (
    status === 400 &&
    ("body" in record || record.type === "entity.parse.failed")
  );
}

// === ARCHIVO: src/acceptance/f1.test.ts ===
import { ProductRequestValidator } from "../application/validation/product-request-validator";
import { ValidationError } from "../domain/errors/validation-error";
import { FieldError } from "../domain/models/http-problem";

describe("ProductRequestValidator", () => {
  const validator = new ProductRequestValidator();

  it("Normaliza una consulta de catalogo valida", () => {
    const query = Object.freeze({ availableOnly: "true", page: "2", pageSize: "10" });

    const result = validator.validateListQuery(query);

    expect(result).toEqual({ availableOnly: true, page: 2, pageSize: 10 });
    expect(query).toEqual({ availableOnly: "true", page: "2", pageSize: "10" });
  });

  it("Aplica valores por defecto a la consulta", () => {
    const result = validator.validateListQuery({});

    expect(result).toEqual({ availableOnly: false, page: 1, pageSize: 20 });
  });

  it("Rechaza paginacion fuera de rango", () => {
    const pageError = captureValidationError(() => validator.validateListQuery({ page: "0" }));
    const pageSizeError = captureValidationError(() =>
      validator.validateListQuery({ pageSize: "101" }),
    );

    expect(fieldsOf(pageError)).toContain("page");
    expect(fieldsOf(pageSizeError)).toContain("pageSize");
  });

  it("Rechaza un identificador de producto invalido", () => {
    const error = captureValidationError(() => validator.validateProductId("abc"));

    expect(fieldsOf(error)).toContain("productId");
  });

  it("Rechaza un ajuste de stock invalido", () => {
    const zeroDelta = captureValidationError(() =>
      validator.validateStockAdjustment({ delta: 0 }),
    );
    const decimalDelta = captureValidationError(() =>
      validator.validateStockAdjustment({ delta: 1.5 }),
    );

    expect(fieldsOf(zeroDelta)).toContain("delta");
    expect(fieldsOf(decimalDelta)).toContain("delta");
  });
});

function captureValidationError(action: () => unknown): ValidationError {
  try {
    action();
  } catch (error) {
    expect(error).toBeInstanceOf(ValidationError);
    return error as ValidationError;
  }
  throw new Error("Se esperaba un ValidationError y no se lanzó ningún error");
}

function fieldsOf(error: ValidationError): string[] {
  const candidate = error as ValidationError & { details?: FieldError[] };
  const details = Array.isArray(candidate.details) ? candidate.details : [];
  return details.map((detail) => detail.field);
}

// === ARCHIVO: src/acceptance/f2.test.ts ===
import { InMemoryProductRepository } from "../adapters/outbound/persistence/in-memory-product-repository";
import { ProductCatalogService } from "../application/catalog/product-catalog-service";
import { InsufficientStockError } from "../domain/errors/insufficient-stock-error";
import { ProductNotFoundError } from "../domain/errors/product-not-found-error";
import { Product } from "../domain/models/product";
import { ProductListQuery } from "../domain/models/product-list-query";

class InMemoryCatalogRepositoryDouble {
  private products: Product[];
  readonly savedProducts: Product[] = [];

  constructor(seed: readonly Product[] = []) {
    this.products = seed.map((product) => new Product(product));
  }

  async findAll(): Promise<Product[]> {
    return this.products.map((product) => new Product(product));
  }

  async findById(productId: string | number): Promise<Product | null> {
    const numericId = typeof productId === "number" ? productId : Number(productId);
    const product = this.products.find((candidate) => candidate.id === numericId);
    return product ? new Product(product) : null;
  }

  async save(product: Product): Promise<Product> {
    const persisted = new Product(product);
    this.savedProducts.push(new Product(persisted));

    const index = this.products.findIndex((candidate) => candidate.id === persisted.id);
    if (index >= 0) {
      this.products[index] = new Product(persisted);
    }

    return new Product(persisted);
  }
}

class FailingCatalogRepositoryDouble extends InMemoryCatalogRepositoryDouble {
  constructor(private readonly failure: Error) {
    super();
  }

  override async findAll(): Promise<Product[]> {
    throw this.failure;
  }
}

function makeProduct(id: number, stock: number): Product {
  return new Product({
    id,
    name: `Producto ${id}`,
    price: id * 10,
    stock,
  });
}

describe("ProductCatalogService", () => {
  it("Filtra y pagina los productos disponibles", async () => {
    const repository = new InMemoryCatalogRepositoryDouble([
      makeProduct(1, 5),
      makeProduct(2, 0),
      makeProduct(3, 2),
    ]);
    const service = new ProductCatalogService(repository);

    const result = await service.listProducts(
      new ProductListQuery({ page: 1, pageSize: 1, availableOnly: true }),
    );

    expect(result.items.map((product) => product.id)).toEqual([1]);
    expect(result.page).toBe(1);
    expect(result.pageSize).toBe(1);
    expect(result.totalItems).toBe(2);
    expect(result.totalPages).toBe(2);

    const storedProducts = await repository.findAll();
    expect(
      storedProducts.map((product) => ({ id: product.id, stock: product.stock })),
    ).toEqual([
      { id: 1, stock: 5 },
      { id: 2, stock: 0 },
      { id: 3, stock: 2 },
    ]);
  });

  it("Devuelve el detalle de un producto con stock", async () => {
    const repository = new InMemoryCatalogRepositoryDouble([makeProduct(7, 4)]);
    const service = new ProductCatalogService(repository);

    const result = await service.getProduct("7");

    expect(result).toBeInstanceOf(Product);
    expect(result).toMatchObject({ id: 7, stock: 4 });
  });

  it("Rechaza la consulta de un producto inexistente", async () => {
    const repository = new InMemoryCatalogRepositoryDouble([]);
    const service = new ProductCatalogService(repository);

    await expect(service.getProduct("999")).rejects.toBeInstanceOf(ProductNotFoundError);
    expect(repository.savedProducts).toHaveLength(0);
  });

  it("Descuenta stock sin volverlo negativo", async () => {
    const repository = new InMemoryCatalogRepositoryDouble([makeProduct(1, 5)]);
    const service = new ProductCatalogService(repository);

    const result = await service.changeStock("1", -2);

    expect(result).toMatchObject({ id: 1, stock: 3 });
    expect(repository.savedProducts).toHaveLength(1);
    expect(repository.savedProducts[0].stock).toBe(3);
  });

  it("Rechaza un ajuste que deja stock negativo", async () => {
    const repository = new InMemoryCatalogRepositoryDouble([makeProduct(1, 1)]);
    const service = new ProductCatalogService(repository);

    await expect(service.changeStock("1", -2)).rejects.toBeInstanceOf(
      InsufficientStockError,
    );
    expect(repository.savedProducts).toHaveLength(0);
  });

  it("Propaga un fallo de lectura del repositorio", async () => {
    const failure = new Error("fallo de lectura");
    const service = new ProductCatalogService(
      new FailingCatalogRepositoryDouble(failure),
    );

    await expect(service.listProducts(new ProductListQuery())).rejects.toBe(failure);
  });
});

describe("InMemoryProductRepository", () => {
  it("Entrega copias para proteger el inventario almacenado", async () => {
    const repository = new InMemoryProductRepository([makeProduct(1, 5)]);

    const products = await repository.findAll();
    const leakedProduct = products[0] as unknown as { stock: number };
    leakedProduct.stock = 99;

    const storedProduct = await repository.findById(1);
    expect(storedProduct?.stock).toBe(5);
  });

  it("Devuelve null cuando el producto no existe", async () => {
    const repository = new InMemoryProductRepository();

    await expect(repository.findById("999")).resolves.toBeNull();
  });

  it("Persiste el stock actualizado", async () => {
    const repository = new InMemoryProductRepository([makeProduct(7, 5)]);
    const updatedProduct = new Product({
      id: 7,
      name: "Producto 7",
      price: 70,
      stock: 3,
    });

    await repository.save(updatedProduct);

    const storedProduct = await repository.findById(7);
    expect(storedProduct?.stock).toBe(3);
  });

  it("Rechaza el guardado de un producto inexistente", async () => {
    const repository = new InMemoryProductRepository([makeProduct(1, 5)]);
    const missingProduct = new Product({
      id: 99,
      name: "Producto inexistente",
      price: 10,
      stock: 2,
    });

    await expect(repository.save(missingProduct)).rejects.toBeInstanceOf(
      ProductNotFoundError,
    );

    const storedProducts = await repository.findAll();
    expect(storedProducts).toHaveLength(1);
    expect(storedProducts[0]).toMatchObject({ id: 1, stock: 5 });
  });
});

// === ARCHIVO: src/acceptance/f3.test.ts ===
import { mapErrorToHttpProblem } from "../application/errors/http-error-problem-mapper";
import { InsufficientStockError } from "../domain/errors/insufficient-stock-error";
import { ProductNotFoundError } from "../domain/errors/product-not-found-error";
import { ValidationError } from "../domain/errors/validation-error";
import type { FieldError, HttpProblem } from "../domain/models/http-problem";

function createSharedError<T extends Error>(
  errorType: { prototype: T },
  properties: Record<string, unknown>,
): T {
  const instance = Object.create(errorType.prototype) as T;

  for (const [key, value] of Object.entries(properties)) {
    Object.defineProperty(instance, key, {
      configurable: true,
      enumerable: true,
      value,
      writable: true,
    });
  }

  return instance;
}

function makeValidationError(details: FieldError[]): ValidationError {
  return createSharedError(ValidationError, {
    name: "ValidationError",
    message: "La solicitud contiene datos inválidos.",
    details,
    stack: "stack interno de validación",
  });
}

function makeProductNotFoundError(): ProductNotFoundError {
  return createSharedError(ProductNotFoundError, {
    name: "ProductNotFoundError",
    message: "Producto 999 no encontrado",
    productId: 999,
    stack: "stack interno de producto",
  });
}

function makeInsufficientStockError(): InsufficientStockError {
  return createSharedError(InsufficientStockError, {
    name: "InsufficientStockError",
    message: "Stock insuficiente para el producto 1",
    productId: 1,
    availableStock: 1,
    requestedStock: 2,
    stack: "stack interno de stock",
  });
}

describe("mapErrorToHttpProblem", () => {
  it("Convierte ValidationError en 400 con detalles por campo", () => {
    const details: FieldError[] = [
      {
        field: "page",
        message: "page debe ser un entero positivo",
      },
    ];

    const problem: HttpProblem = mapErrorToHttpProblem(
      makeValidationError(details),
    );

    expect(problem).toEqual({
      status: 400,
      code: "VALIDATION_ERROR",
      message: "La solicitud contiene datos inválidos.",
      details,
    });
    expect(problem).not.toHaveProperty("stack");
  });

  it("Convierte un producto inexistente en 404", () => {
    const problem: HttpProblem = mapErrorToHttpProblem(
      makeProductNotFoundError(),
    );

    expect(problem).toEqual({
      status: 404,
      code: "PRODUCT_NOT_FOUND",
      message: "El producto solicitado no existe.",
    });
    expect(problem).not.toHaveProperty("stack");
  });

  it("Convierte stock insuficiente en 409", () => {
    const problem: HttpProblem = mapErrorToHttpProblem(
      makeInsufficientStockError(),
    );

    expect(problem).toEqual({
      status: 409,
      code: "INSUFFICIENT_STOCK",
      message: "No hay stock suficiente para completar la operación.",
    });
    expect(problem).not.toHaveProperty("stack");
  });

  it("Convierte un JSON mal formado en 400", () => {
    const receivedFragment = "dato interno";
    const parserError = Object.assign(
      new SyntaxError("Unexpected token in JSON at position 17"),
      {
        status: 400,
        statusCode: 400,
        type: "entity.parse.failed",
        body: `{"name":"${receivedFragment}"`,
      },
    );

    const problem: HttpProblem = mapErrorToHttpProblem(parserError);

    expect(problem).toEqual({
      status: 400,
      code: "INVALID_JSON",
      message: "El cuerpo de la solicitud no contiene un JSON válido.",
    });
    expect(JSON.stringify(problem)).not.toContain(receivedFragment);
    expect(problem).not.toHaveProperty("stack");
  });

  it("Un error desconocido produce una respuesta generica", () => {
    const internalMessage = "detalle secreto";
    const error = Object.assign(new Error(internalMessage), {
      internalCode: "SQL_CONSTRAINT_DETAIL",
    });

    const problem: HttpProblem = mapErrorToHttpProblem(error);

    expect(problem).toEqual({
      status: 500,
      code: "INTERNAL_ERROR",
      message: "Ocurrió un error interno. Inténtalo de nuevo más tarde.",
    });
    expect(problem.message).not.toContain(internalMessage);
    expect(JSON.stringify(problem)).not.toContain(internalMessage);
    expect(problem).not.toHaveProperty("stack");
  });
});

// === ARCHIVO: src/domain/models/http-problem.ts ===
/**
 * Detalle público de un campo que no superó la validación.
 * Solo contiene información segura para exponer al consumidor de la API.
 */
export interface FieldError {
  readonly field: string;
  readonly message: string;
}

/**
 * Representación estable de un error HTTP.
 * El adaptador de salida puede serializarla sin filtrar información interna.
 */
export interface HttpProblem {
  readonly status: number;
  readonly code: string;
  readonly message: string;
  readonly details?: FieldError[];
}

// === ARCHIVO: src/domain/errors/validation-error.ts ===
import { FieldError } from "../models/http-problem";

const DEFAULT_VALIDATION_MESSAGE = "La solicitud contiene datos inválidos";

/**
 * Error de dominio producido cuando una entrada no cumple las reglas públicas
 * del contrato. Conserva exclusivamente detalles seguros por campo.
 */
export class ValidationError extends Error {
  readonly code = "VALIDATION_ERROR";
  readonly status = 400;
  readonly details: FieldError[];

  constructor(details: readonly FieldError[], message?: string);
  constructor(message: string, details?: readonly FieldError[]);
  constructor(
    messageOrDetails: string | readonly FieldError[] = DEFAULT_VALIDATION_MESSAGE,
    detailsOrMessage: readonly FieldError[] | string = [],
  ) {
    const message =
      typeof messageOrDetails === "string"
        ? messageOrDetails
        : typeof detailsOrMessage === "string"
          ? detailsOrMessage
          : DEFAULT_VALIDATION_MESSAGE;

    const rawDetails = Array.isArray(messageOrDetails)
      ? messageOrDetails
      : Array.isArray(detailsOrMessage)
        ? detailsOrMessage
        : [];

    super(message);

    this.name = "ValidationError";
    this.details = rawDetails
      .filter(
        (detail): detail is FieldError =>
          typeof detail === "object" &&
          detail !== null &&
          typeof detail.field === "string" &&
          typeof detail.message === "string",
      )
      .map((detail) => ({
        field: detail.field,
        message: detail.message,
      }));

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// === ARCHIVO: src/domain/errors/product-not-found-error.ts ===
/**
 * Error de dominio que indica que el catálogo no contiene el producto pedido.
 * No conoce ni expone detalles del mecanismo de persistencia utilizado.
 */
export class ProductNotFoundError extends Error {
  readonly code = "PRODUCT_NOT_FOUND";
  readonly status = 404;
  readonly productId: string;

  constructor(productId: string | number, message?: string) {
    const normalizedProductId = String(productId);

    super(
      message ??
        `No se encontró el producto con identificador ${normalizedProductId}`,
    );

    this.name = "ProductNotFoundError";
    this.productId = normalizedProductId;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// === ARCHIVO: src/domain/errors/insufficient-stock-error.ts ===
export interface InsufficientStockErrorProps {
  productId?: string | number;
  currentStock?: number;
  availableStock?: number;
  delta?: number;
  requestedDelta?: number;
  resultingStock?: number;
  message?: string;
}

interface ParsedInsufficientStockError {
  message?: string;
  productId?: string | number;
  currentStock?: number;
  availableStock?: number;
  requestedDelta?: number;
  resultingStock?: number;
}

export class InsufficientStockError extends Error {
  readonly code = "INSUFFICIENT_STOCK";
  readonly productId?: string | number;
  readonly currentStock?: number;
  readonly availableStock?: number;
  readonly requestedDelta?: number;
  readonly resultingStock?: number;

  constructor(...args: unknown[]) {
    const parsed = parseConstructorArgs(args);
    super(parsed.message ?? buildDefaultMessage(parsed.productId));
    this.name = "InsufficientStockError";
    this.productId = parsed.productId;
    this.currentStock = parsed.currentStock;
    this.availableStock = parsed.availableStock ?? parsed.currentStock;
    this.requestedDelta = parsed.requestedDelta;
    this.resultingStock = parsed.resultingStock;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

function parseConstructorArgs(args: readonly unknown[]): ParsedInsufficientStockError {
  const parsed: ParsedInsufficientStockError = {};
  const strings: string[] = [];
  const numbers: number[] = [];

  for (const arg of args) {
    if (typeof arg === "string") {
      strings.push(arg);
    } else if (typeof arg === "number" && Number.isFinite(arg)) {
      numbers.push(arg);
    } else if (isErrorProps(arg)) {
      mergeProps(parsed, arg);
    }
  }

  if (strings.length === 1 && numbers.length === 0) {
    parsed.message = parsed.message ?? strings[0];
  } else if (strings.length > 0) {
    parsed.productId = parsed.productId ?? strings[0];
    if (strings.length > 1) {
      parsed.message = parsed.message ?? strings[1];
    }
  }

  const pending = [...numbers];
  if (parsed.productId === undefined && pending.length >= 3) {
    parsed.productId = pending.shift();
  }
  if (parsed.currentStock === undefined && pending.length > 0) {
    parsed.currentStock = pending.shift();
  }
  if (parsed.requestedDelta === undefined && pending.length > 0) {
    parsed.requestedDelta = pending.shift();
  }
  if (
    parsed.resultingStock === undefined &&
    parsed.currentStock !== undefined &&
    parsed.requestedDelta !== undefined
  ) {
    parsed.resultingStock = parsed.currentStock + parsed.requestedDelta;
  }

  return parsed;
}

function isErrorProps(value: unknown): value is InsufficientStockErrorProps {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergeProps(target: ParsedInsufficientStockError, props: InsufficientStockErrorProps): void {
  target.productId = target.productId ?? props.productId;
  target.currentStock = target.currentStock ?? props.currentStock;
  target.availableStock = target.availableStock ?? props.availableStock;
  target.requestedDelta = target.requestedDelta ?? props.requestedDelta ?? props.delta;
  target.resultingStock = target.resultingStock ?? props.resultingStock;
  target.message = target.message ?? props.message;
}

function buildDefaultMessage(productId: string | number | undefined): string {
  if (productId === undefined) {
    return "El ajuste solicitado dejaría el stock del producto por debajo de cero";
  }
  return `El producto ${productId} no tiene stock suficiente para aplicar el ajuste solicitado`;
}

// === ARCHIVO: src/domain/ports/product-repository.ts ===
import { Product } from "../models/product";

export interface ProductRepository {
  findAll(): Promise<Product[]>;
  findById(productId: string | number): Promise<Product | null>;
  save(product: Product): Promise<Product>;
  nextIdentity?(): Promise<number>;
  create?(product: Product): Promise<Product>;
  deleteById?(productId: string | number): Promise<Product | null>;
}

// === ARCHIVO: src/domain/ports/product-request-validation.ts ===
import { ProductDraft } from "../models/product-draft";
import { ProductListQuery } from "../models/product-list-query";
import { StockAdjustment } from "../models/stock-adjustment";

export interface ProductRequestValidation {
  validateListQuery(query: unknown): ProductListQuery;
  validateProductId(value: unknown): string;
  validateCreateProduct(body: unknown): ProductDraft;
  validateUpdateProduct(body: unknown): ProductDraft;
  validateStockAdjustment(body: unknown): StockAdjustment;
}

export type ProductRequestValidationPort = ProductRequestValidation;

// === ARCHIVO: src/domain/ports/product-catalog.ts ===
import { ProductDraft } from "../models/product-draft";
import { ProductListQuery } from "../models/product-list-query";
import { ProductPage } from "../models/product-page";
import { Product } from "../models/product";

/**
 * Puerto de casos de uso del catalogo consumido por el adaptador HTTP.
 * El contrato trabaja con modelos del dominio y nunca con req/res de Express.
 */
export interface ProductCatalog {
  listProducts(query: ProductListQuery): Promise<ProductPage>;
  createProduct(draft: ProductDraft): Promise<Product>;
  getProduct(productId: string): Promise<Product>;
  replaceProduct(productId: string, draft: ProductDraft): Promise<Product>;
  deleteProduct(productId: string): Promise<Product>;
  changeStock(productId: string, delta: number): Promise<Product>;
}

export type ProductCatalogPort = ProductCatalog;

// === ARCHIVO: src/domain/ports/http-error-mapper.ts ===
import { HttpProblem } from "../models/http-problem";

/**
 * Puerto que convierte cualquier error, conocido o desconocido, en un
 * problema HTTP publico sin exponer detalles internos.
 */
export interface HttpErrorMapper {
  map(error: unknown): HttpProblem;
  mapError(error: unknown): HttpProblem;
  toHttpProblem(error: unknown): HttpProblem;
  mapToHttpProblem(error: unknown): HttpProblem;
  mapToProblem(error: unknown): HttpProblem;
  mapErrorToHttpProblem(error: unknown): HttpProblem;
  handle(error: unknown): HttpProblem;
}

export type HttpErrorMapperPort = HttpErrorMapper;

// === ARCHIVO: src/domain/ports/error-logger.ts ===
/**
 * Contexto seguro para diagnosticar un error sin incorporarlo a la respuesta HTTP.
 * El índice abierto permite agregar datos operativos sin acoplar el puerto al transporte.
 */
export interface ErrorLogContext {
  readonly [key: string]: unknown;
  readonly requestId?: string;
  readonly method?: string;
  readonly path?: string;
  readonly statusCode?: number;
  readonly metadata?: Readonly<Record<string, unknown>>;
}

/** Entrada inmutable que conserva el error original para diagnóstico interno. */
export interface ErrorLogEntry {
  readonly error: unknown;
  readonly context: ErrorLogContext;
  readonly occurredAt: string;
}

/**
 * Puerto de salida para registrar fallos. Las implementaciones deciden el destino,
 * pero nunca deben propagar el error recibido ni exponerlo al cliente.
 */
export interface ErrorLogger {
  logError(error: unknown, context?: ErrorLogContext): void;
}

/**
 * Construye una entrada consistente y permite inyectar la fecha en pruebas.
 * No inspecciona ni transforma el error: la causa original queda disponible para
 * la infraestructura de observabilidad.
 */
export function createErrorLogEntry(
  error: unknown,
  context: ErrorLogContext = {},
  occurredAt: Date = new Date(),
): ErrorLogEntry {
  return {
    error,
    context: Object.freeze({ ...context }),
    occurredAt: occurredAt.toISOString(),
  };
}

export type ErrorLoggerPort = ErrorLogger;

// === ARCHIVO: src/adapters/inbound/http/dto/product-request.dto.ts ===
/** Forma común de los cuerpos que modifican los datos comerciales de un producto. */
export interface ProductMutationRequestFields {
  readonly name: string;
  readonly price: number;
  readonly stock: number;
}

export type CreateProductRequestProps = ProductMutationRequestFields;
export type UpdateProductRequestProps = ProductMutationRequestFields;

export interface StockAdjustmentRequestProps {
  readonly delta: number;
}

/**
 * DTO de entrada para POST /products. No contiene identidad ni reglas de negocio:
 * la validación y la creación del modelo pertenecen al núcleo de la aplicación.
 */
export class CreateProductRequest {
  readonly name: string;
  readonly price: number;
  readonly stock: number;

  constructor(props: CreateProductRequestProps);
  constructor(name: string, price: number, stock: number);
  constructor(
    nameOrProps: string | CreateProductRequestProps,
    price?: number,
    stock?: number,
  ) {
    if (typeof nameOrProps === "string") {
      this.name = nameOrProps;
      this.price = price ?? 0;
      this.stock = stock ?? 0;
      return;
    }

    this.name = nameOrProps.name;
    this.price = nameOrProps.price;
    this.stock = nameOrProps.stock;
  }
}

/** DTO de entrada para PUT /products/:productId. */
export class UpdateProductRequest {
  readonly name: string;
  readonly price: number;
  readonly stock: number;

  constructor(props: UpdateProductRequestProps);
  constructor(name: string, price: number, stock: number);
  constructor(
    nameOrProps: string | UpdateProductRequestProps,
    price?: number,
    stock?: number,
  ) {
    if (typeof nameOrProps === "string") {
      this.name = nameOrProps;
      this.price = price ?? 0;
      this.stock = stock ?? 0;
      return;
    }

    this.name = nameOrProps.name;
    this.price = nameOrProps.price;
    this.stock = nameOrProps.stock;
  }
}

/** DTO de entrada para PATCH /products/:productId/stock. */
export class StockAdjustmentRequest {
  readonly delta: number;

  constructor(delta: number);
  constructor(props: StockAdjustmentRequestProps);
  constructor(deltaOrProps: number | StockAdjustmentRequestProps) {
    this.delta =
      typeof deltaOrProps === "number" ? deltaOrProps : deltaOrProps.delta;
  }
}

export type CreateProductRequestDto = CreateProductRequest;
export type UpdateProductRequestDto = UpdateProductRequest;
export type StockAdjustmentRequestDto = StockAdjustmentRequest;

export type CreateProductDto = CreateProductRequest;
export type UpdateProductDto = UpdateProductRequest;
export type StockAdjustmentDto = StockAdjustmentRequest;

export type ProductMutationRequestDto =
  | CreateProductRequestDto
  | UpdateProductRequestDto;

// === ARCHIVO: src/main.ts ===
import express, {
  type Express,
  type NextFunction,
  type Request,
  type Response,
} from "express";
import type { Server } from "node:http";
import { Product } from "./domain/models/product";
import type { HttpProblem } from "./domain/models/http-problem";
import { InMemoryProductRepository } from "./adapters/outbound/persistence/in-memory-product-repository";
import { ConsoleErrorLogger } from "./adapters/inbound/http/console-error-logger";
import { ProductRequestValidator } from "./application/validation/product-request-validator";
import { ProductCatalogService } from "./application/catalog/product-catalog-service";
import { mapErrorToHttpProblem } from "./application/errors/http-error-problem-mapper";

const DEFAULT_PRODUCTS: readonly Product[] = [
  new Product({ id: 1, name: "Teclado mecánico", price: 250000, stock: 12 }),
  new Product({ id: 2, name: "Mouse inalámbrico", price: 90000, stock: 25 }),
  new Product({ id: 3, name: "Monitor 27 pulgadas", price: 850000, stock: 6 }),
  new Product({ id: 4, name: "Base refrigerante", price: 120000, stock: 0 }),
];

type AsyncRouteHandler = (req: Request, res: Response) => Promise<void>;

export function createApplication(): Express {
  const productRepository = new InMemoryProductRepository(DEFAULT_PRODUCTS);
  const productCatalog = new ProductCatalogService(productRepository);
  const requestValidator = new ProductRequestValidator();
  const errorLogger = new ConsoleErrorLogger();
  const application = express();

  application.disable("x-powered-by");
  application.use(express.json({ limit: "100kb" }));

  application.get(
    "/products",
    asyncRoute(async (req, res) => {
      const query = requestValidator.validateListQuery(req.query);
      const productPage = await productCatalog.listProducts(query);
      res.json(productPage);
    }),
  );

  application.post(
    "/products",
    asyncRoute(async (req, res) => {
      const draft = requestValidator.validateCreateProduct(req.body);
      const product = await productCatalog.createProduct(draft);
      res.json(product);
    }),
  );

  application.get(
    "/products/:productId",
    asyncRoute(async (req, res) => {
      const productId = requestValidator.validateProductId(req.params.productId);
      const product = await productCatalog.getProduct(productId);
      res.json(product);
    }),
  );

  application.put(
    "/products/:productId",
    asyncRoute(async (req, res) => {
      const productId = requestValidator.validateProductId(req.params.productId);
      const draft = requestValidator.validateUpdateProduct(req.body);
      const product = await productCatalog.replaceProduct(productId, draft);
      res.json(product);
    }),
  );

  application.delete(
    "/products/:productId",
    asyncRoute(async (req, res) => {
      const productId = requestValidator.validateProductId(req.params.productId);
      const product = await productCatalog.deleteProduct(productId);
      res.json(product);
    }),
  );

  application.patch(
    "/products/:productId/stock",
    asyncRoute(async (req, res) => {
      const productId = requestValidator.validateProductId(req.params.productId);
      const adjustment = requestValidator.validateStockAdjustment(req.body);
      const product = await productCatalog.changeStock(productId, adjustment.delta);
      res.json(product);
    }),
  );

  application.use((req: Request, res: Response) => {
    const problem: HttpProblem = {
      status: 404,
      code: "ROUTE_NOT_FOUND",
      message: `No existe la ruta ${req.method} ${req.originalUrl}`,
    };
    res.statusCode = problem.status;
    res.json(problem);
  });

  application.use(
    (error: unknown, req: Request, res: Response, next: NextFunction): void => {
      if (res.headersSent) {
        next(error);
        return;
      }

      let problem: HttpProblem;
      try {
        problem = mapErrorToHttpProblem(error);
      } catch (mappingError) {
        problem = {
          status: 500,
          code: "INTERNAL_SERVER_ERROR",
          message: "Ocurrió un error interno al procesar la solicitud",
        };
        errorLogger.logError(mappingError, {
          method: req.method,
          path: req.originalUrl,
          statusCode: problem.status,
        });
      }

      errorLogger.logError(error, {
        method: req.method,
        path: req.originalUrl,
        statusCode: problem.status,
      });

      res.statusCode = problem.status;
      res.json(problem);
    },
  );

  return application;
}

export function startHttpServer(
  port: number = readPort(),
  host: string = readHost(),
): Server {
  const application = createApplication();
  const server = application.listen(port, host, () => {
    console.log(`API de catálogo escuchando en http://${host}:${port}`);
  });

  server.on("error", (error: Error) => {
    console.error(`No fue posible iniciar el servidor HTTP: ${error.message}`);
    process.exitCode = 1;
  });

  return server;
}

function asyncRoute(handler: AsyncRouteHandler) {
  return (req: Request, res: Response, next: NextFunction): void => {
    void handler(req, res).catch(next);
  };
}

function readPort(): number {
  const rawValue = process.env.PORT;
  if (rawValue === undefined || rawValue.trim() === "") {
    return 3000;
  }

  const port = Number(rawValue);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new RangeError("PORT debe ser un entero entre 1 y 65535");
  }
  return port;
}

function readHost(): string {
  const rawValue = process.env.HOST;
  if (rawValue === undefined || rawValue.trim() === "") {
    return "0.0.0.0";
  }

  const host = rawValue.trim();
  if (host.length > 255 || /\s/.test(host)) {
    throw new RangeError("HOST debe ser un nombre de host o dirección válida");
  }
  return host;
}

function installShutdownHandlers(server: Server): void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }
    shuttingDown = true;
    console.log(`Señal ${signal} recibida; cerrando el servidor HTTP`);

    server.close((error?: Error) => {
      if (error !== undefined) {
        console.error(`Error al cerrar el servidor: ${error.message}`);
        process.exitCode = 1;
      }
      process.exit(process.exitCode ?? 0);
    });

    setTimeout(() => {
      console.error("El cierre ordenado excedió el tiempo permitido");
      process.exit(1);
    }, 10_000).unref();
  };

  process.once("SIGINT", () => shutdown("SIGINT"));
  process.once("SIGTERM", () => shutdown("SIGTERM"));
}

if (require.main === module) {
  const server = startHttpServer();
  installShutdownHandlers(server);
}

// === ARCHIVO: src/adapters/inbound/http/product-http-adapter.ts ===
import express, { Router } from "express";
import type { NextFunction, Request, RequestHandler, Response } from "express";
import type { ProductCatalog } from "../../../domain/ports/product-catalog";
import type { ProductRequestValidation } from "../../../domain/ports/product-request-validation";

export interface ProductHttpRouterDependencies {
  readonly productCatalog?: ProductCatalog;
  readonly catalog?: ProductCatalog;
  readonly productService?: ProductCatalog;
  readonly productCatalogService?: ProductCatalog;
  readonly catalogService?: ProductCatalog;
  readonly catalogPort?: ProductCatalog;
  readonly productRequestValidation?: ProductRequestValidation;
  readonly productRequestValidationPort?: ProductRequestValidation;
  readonly requestValidation?: ProductRequestValidation;
  readonly validator?: ProductRequestValidation;
  readonly productRequestValidator?: ProductRequestValidation;
  readonly productValidator?: ProductRequestValidation;
  readonly validation?: ProductRequestValidation;
  readonly validationPort?: ProductRequestValidation;
}

export type ProductHttpAdapterDependencies = ProductHttpRouterDependencies;

interface ResolvedProductHttpDependencies {
  readonly productCatalog: ProductCatalog;
  readonly requestValidation: ProductRequestValidation;
}

type AsyncRouteHandler = (request: Request, response: Response) => Promise<void>;

const PRODUCT_CATALOG_KEYS = [
  "productCatalog",
  "catalog",
  "productService",
  "productCatalogService",
  "catalogService",
  "catalogPort",
] as const;

const REQUEST_VALIDATION_KEYS = [
  "productRequestValidation",
  "productRequestValidationPort",
  "requestValidation",
  "validator",
  "productRequestValidator",
  "productValidator",
  "validation",
  "validationPort",
] as const;

export function createProductRouter(
  dependencies: ProductHttpRouterDependencies,
): Router;
export function createProductRouter(
  productCatalog: ProductCatalog,
  requestValidation: ProductRequestValidation,
): Router;
export function createProductRouter(
  requestValidation: ProductRequestValidation,
  productCatalog: ProductCatalog,
): Router;
export function createProductRouter(
  productPorts: ProductCatalog & ProductRequestValidation,
): Router;
export function createProductRouter(
  first: ProductHttpRouterDependencies | ProductCatalog | ProductRequestValidation,
  second?: ProductCatalog | ProductRequestValidation,
): Router {
  const dependencies = resolveProductHttpDependencies(first, second);
  const resourceRouter = Router();

  resourceRouter.use(express.json());

  resourceRouter.get(
    "/",
    asyncHandler(async (request, response) => {
      const query = dependencies.requestValidation.validateListQuery(request.query);
      const productPage = await dependencies.productCatalog.listProducts(query);
      sendJson(response, productPage);
    }),
  );

  resourceRouter.post(
    "/",
    asyncHandler(async (request, response) => {
      const draft = dependencies.requestValidation.validateCreateProduct(request.body);
      const product = await dependencies.productCatalog.createProduct(draft);
      sendJson(response, product);
    }),
  );

  resourceRouter.patch(
    "/:productId/stock",
    asyncHandler(async (request, response) => {
      const productId = dependencies.requestValidation.validateProductId(
        request.params.productId,
      );
      const adjustment = dependencies.requestValidation.validateStockAdjustment(
        request.body,
      );
      const product = await dependencies.productCatalog.changeStock(
        productId,
        adjustment.delta,
      );
      sendJson(response, product);
    }),
  );

  resourceRouter.get(
    "/:productId",
    asyncHandler(async (request, response) => {
      const productId = dependencies.requestValidation.validateProductId(
        request.params.productId,
      );
      const product = await dependencies.productCatalog.getProduct(productId);
      sendJson(response, product);
    }),
  );

  resourceRouter.put(
    "/:productId",
    asyncHandler(async (request, response) => {
      const productId = dependencies.requestValidation.validateProductId(
        request.params.productId,
      );
      const draft = dependencies.requestValidation.validateUpdateProduct(request.body);
      const product = await dependencies.productCatalog.replaceProduct(productId, draft);
      sendJson(response, product);
    }),
  );

  resourceRouter.delete(
    "/:productId",
    asyncHandler(async (request, response) => {
      const productId = dependencies.requestValidation.validateProductId(
        request.params.productId,
      );
      const product = await dependencies.productCatalog.deleteProduct(productId);
      sendJson(response, product);
    }),
  );

  return createMountAwareRouter(resourceRouter);
}

export const createProductHttpRouter = createProductRouter;
export const createProductRouterAdapter = createProductRouter;
export const productRouterFactory = createProductRouter;
export const productHttpRouterFactory = createProductRouter;

export default createProductRouter;

function resolveProductHttpDependencies(
  first: ProductHttpRouterDependencies | ProductCatalog | ProductRequestValidation,
  second?: ProductCatalog | ProductRequestValidation,
): ResolvedProductHttpDependencies {
  const dependencyBag = asRecord(first);
  let productCatalog = readFirstDefined(dependencyBag, PRODUCT_CATALOG_KEYS);
  let requestValidation = readFirstDefined(dependencyBag, REQUEST_VALIDATION_KEYS);

  if (!isProductCatalog(productCatalog)) {
    if (isProductCatalog(first)) {
      productCatalog = first;
    } else if (isProductCatalog(second)) {
      productCatalog = second;
    }
  }

  if (!isProductRequestValidation(requestValidation)) {
    if (isProductRequestValidation(first)) {
      requestValidation = first;
    } else if (isProductRequestValidation(second)) {
      requestValidation = second;
    }
  }

  if (!isProductCatalog(productCatalog) || !isProductRequestValidation(requestValidation)) {
    throw new TypeError(
      "createProductRouter requiere un ProductCatalog y un ProductRequestValidation",
    );
  }

  return { productCatalog, requestValidation };
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  if (typeof value !== "object" || value === null) {
    return undefined;
  }
  return value as Record<string, unknown>;
}

function readFirstDefined(
  source: Record<string, unknown> | undefined,
  keys: readonly string[],
): unknown {
  if (source === undefined) {
    return undefined;
  }

  for (const key of keys) {
    const value = source[key];
    if (value !== undefined && value !== null) {
      return value;
    }
  }

  return undefined;
}

function isProductCatalog(value: unknown): value is ProductCatalog {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.listProducts === "function" &&
    typeof candidate.getProduct === "function" &&
    typeof candidate.createProduct === "function" &&
    typeof candidate.replaceProduct === "function" &&
    typeof candidate.deleteProduct === "function" &&
    typeof candidate.changeStock === "function"
  );
}

function isProductRequestValidation(value: unknown): value is ProductRequestValidation {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.validateListQuery === "function" &&
    typeof candidate.validateProductId === "function" &&
    typeof candidate.validateCreateProduct === "function" &&
    typeof candidate.validateUpdateProduct === "function" &&
    typeof candidate.validateStockAdjustment === "function"
  );
}

function asyncHandler(handler: AsyncRouteHandler): RequestHandler {
  return (request, response, next) => {
    void handler(request, response).catch(next);
  };
}

function sendJson(response: Response, payload: unknown): void {
  response.statusCode = 200;
  response.json(payload);
}

function createMountAwareRouter(resourceRouter: Router): Router {
  const router = Router();
  const prefixedRouter = Router();

  prefixedRouter.use("/products", resourceRouter);

  router.use((request: Request, response: Response, next: NextFunction) => {
    const baseUrl = typeof request.baseUrl === "string" ? request.baseUrl : "";

    if (isMountedAtProducts(baseUrl)) {
      resourceRouter(request, response, next);
      return;
    }

    prefixedRouter(request, response, next);
  });

  return router;
}

function isMountedAtProducts(baseUrl: string): boolean {
  const normalizedBaseUrl = baseUrl.replace(/\/+$/, "");
  return (
    normalizedBaseUrl === "/products" || normalizedBaseUrl.endsWith("/products")
  );
}

// === ARCHIVO: src/adapters/inbound/http/error-http-adapter.ts ===
import type {
  ErrorRequestHandler,
  NextFunction,
  Request,
  Response,
} from "express";
import type {
  FieldError,
  HttpProblem,
} from "../../../domain/models/http-problem";
import type {
  ErrorLogContext,
  ErrorLogger,
} from "../../../domain/ports/error-logger";
import type { HttpErrorMapper } from "../../../domain/ports/http-error-mapper";

export type HttpErrorMapperFunction = (error: unknown) => HttpProblem;

type HttpErrorMapperDependency = HttpErrorMapper | HttpErrorMapperFunction;

export interface HttpErrorHandlerDependencies {
  readonly errorMapper?: HttpErrorMapperDependency;
  readonly httpErrorMapper?: HttpErrorMapperDependency;
  readonly mapper?: HttpErrorMapperDependency;
  readonly errorMapperPort?: HttpErrorMapperDependency;
  readonly errorMapperFunction?: HttpErrorMapperFunction;
  readonly mapErrorToHttpProblem?: HttpErrorMapperFunction;
  readonly errorLogger?: ErrorLogger;
  readonly errorLoggerPort?: ErrorLogger;
  readonly logger?: ErrorLogger;
}

export type ErrorHandlerDependencies = HttpErrorHandlerDependencies;

interface ResolvedErrorHandlerDependencies {
  readonly errorMapper: HttpErrorMapperDependency;
  readonly errorLogger: ErrorLogger;
}

interface MutablePublicHttpProblem {
  status: number;
  code: string;
  message: string;
  details?: FieldError[];
}

const INTERNAL_ERROR_PROBLEM: HttpProblem = Object.freeze({
  status: 500,
  code: "INTERNAL_SERVER_ERROR",
  message: "Ocurrió un error interno",
});

export function createErrorHandler(
  dependencies: HttpErrorHandlerDependencies,
): ErrorRequestHandler;
export function createErrorHandler(
  errorMapper: HttpErrorMapperDependency,
  errorLogger: ErrorLogger,
): ErrorRequestHandler;
export function createErrorHandler(
  errorLogger: ErrorLogger,
  errorMapper: HttpErrorMapperDependency,
): ErrorRequestHandler;
export function createErrorHandler(
  dependency: HttpErrorMapperDependency & ErrorLogger,
): ErrorRequestHandler;
export function createErrorHandler(
  firstDependency:
    | HttpErrorHandlerDependencies
    | HttpErrorMapperDependency
    | ErrorLogger,
  secondDependency?: HttpErrorMapperDependency | ErrorLogger,
): ErrorRequestHandler {
  const dependencies = resolveDependencies(
    firstDependency,
    secondDependency,
  );

  return (
    error: unknown,
    request: Request,
    response: Response,
    next: NextFunction,
  ): void => {
    const problem = mapErrorSafely(dependencies.errorMapper, error);
    const context = buildErrorLogContext(request, problem.status);

    logErrorSafely(dependencies.errorLogger, error, context);

    if (response.headersSent) {
      next(error);
      return;
    }

    response.statusCode = problem.status;
    response.json(problem);
  };
}

export const createHttpErrorHandler = createErrorHandler;
export const errorHandlerFactory = createErrorHandler;
export default createErrorHandler;

function resolveDependencies(
  firstDependency:
    | HttpErrorHandlerDependencies
    | HttpErrorMapperDependency
    | ErrorLogger,
  secondDependency?: HttpErrorMapperDependency | ErrorLogger,
): ResolvedErrorHandlerDependencies {
  if (secondDependency !== undefined) {
    if (
      isHttpErrorMapperDependency(firstDependency) &&
      isErrorLogger(secondDependency)
    ) {
      return {
        errorMapper: firstDependency,
        errorLogger: secondDependency,
      };
    }

    if (
      isErrorLogger(firstDependency) &&
      isHttpErrorMapperDependency(secondDependency)
    ) {
      return {
        errorMapper: secondDependency,
        errorLogger: firstDependency,
      };
    }

    throw new TypeError(
      "El middleware de errores requiere un mapeador HTTP y un registrador de errores",
    );
  }

  if (
    isHttpErrorMapperDependency(firstDependency) &&
    isErrorLogger(firstDependency)
  ) {
    return {
      errorMapper: firstDependency,
      errorLogger: firstDependency,
    };
  }

  if (isHttpErrorHandlerDependencies(firstDependency)) {
    const errorMapper =
      firstDependency.errorMapper ??
      firstDependency.httpErrorMapper ??
      firstDependency.mapper ??
      firstDependency.errorMapperPort ??
      firstDependency.errorMapperFunction ??
      firstDependency.mapErrorToHttpProblem;
    const errorLogger =
      firstDependency.errorLogger ??
      firstDependency.errorLoggerPort ??
      firstDependency.logger;

    if (
      errorMapper === undefined ||
      errorLogger === undefined ||
      !isHttpErrorMapperDependency(errorMapper) ||
      !isErrorLogger(errorLogger)
    ) {
      throw new TypeError(
        "Las dependencias del middleware de errores están incompletas",
      );
    }

    return { errorMapper, errorLogger };
  }

  throw new TypeError(
    "No fue posible resolver las dependencias del middleware de errores",
  );
}

function isHttpErrorHandlerDependencies(
  value: unknown,
): value is HttpErrorHandlerDependencies {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    "errorMapper" in candidate ||
    "httpErrorMapper" in candidate ||
    "mapper" in candidate ||
    "errorMapperPort" in candidate ||
    "errorMapperFunction" in candidate ||
    "mapErrorToHttpProblem" in candidate ||
    "errorLogger" in candidate ||
    "errorLoggerPort" in candidate ||
    "logger" in candidate
  );
}

function isHttpErrorMapperDependency(
  value: unknown,
): value is HttpErrorMapperDependency {
  if (typeof value === "function") {
    return true;
  }

  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Partial<HttpErrorMapper>;
  return (
    typeof candidate.map === "function" ||
    typeof candidate.mapError === "function" ||
    typeof candidate.toHttpProblem === "function" ||
    typeof candidate.mapToHttpProblem === "function" ||
    typeof candidate.mapToProblem === "function" ||
    typeof candidate.mapErrorToHttpProblem === "function" ||
    typeof candidate.handle === "function"
  );
}

function isErrorLogger(value: unknown): value is ErrorLogger {
  if (
    (typeof value !== "object" && typeof value !== "function") ||
    value === null
  ) {
    return false;
  }

  return typeof (value as Partial<ErrorLogger>).logError === "function";
}

function mapErrorWithPort(
  errorMapper: HttpErrorMapperDependency,
  error: unknown,
): unknown {
  if (typeof errorMapper === "function") {
    return errorMapper(error);
  }

  if (typeof errorMapper.map === "function") {
    return errorMapper.map(error);
  }

  if (typeof errorMapper.mapErrorToHttpProblem === "function") {
    return errorMapper.mapErrorToHttpProblem(error);
  }

  if (typeof errorMapper.mapError === "function") {
    return errorMapper.mapError(error);
  }

  if (typeof errorMapper.toHttpProblem === "function") {
    return errorMapper.toHttpProblem(error);
  }

  if (typeof errorMapper.mapToHttpProblem === "function") {
    return errorMapper.mapToHttpProblem(error);
  }

  if (typeof errorMapper.mapToProblem === "function") {
    return errorMapper.mapToProblem(error);
  }

  return errorMapper.handle(error);
}

function mapErrorSafely(
  errorMapper: HttpErrorMapperDependency,
  error: unknown,
): HttpProblem {
  try {
    return toPublicHttpProblem(mapErrorWithPort(errorMapper, error));
  } catch {
    return INTERNAL_ERROR_PROBLEM;
  }
}

function toPublicHttpProblem(value: unknown): HttpProblem {
  if (!isHttpProblem(value)) {
    return INTERNAL_ERROR_PROBLEM;
  }

  const publicProblem: MutablePublicHttpProblem = {
    status: value.status,
    code: value.code,
    message: value.message,
  };

  if (Array.isArray(value.details)) {
    publicProblem.details = value.details
      .filter(isFieldError)
      .map((detail) => ({
        field: detail.field,
        message: detail.message,
      }));
  }

  return publicProblem;
}

function isHttpProblem(value: unknown): value is HttpProblem {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as {
    status?: unknown;
    code?: unknown;
    message?: unknown;
  };

  return (
    typeof candidate.status === "number" &&
    Number.isInteger(candidate.status) &&
    candidate.status >= 400 &&
    candidate.status <= 599 &&
    typeof candidate.code === "string" &&
    typeof candidate.message === "string"
  );
}

function isFieldError(value: unknown): value is FieldError {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as {
    field?: unknown;
    message?: unknown;
  };

  return (
    typeof candidate.field === "string" &&
    typeof candidate.message === "string"
  );
}

function buildErrorLogContext(
  request: Request,
  statusCode: number,
): ErrorLogContext {
  const context: ErrorLogContext = {
    method: request.method,
    path: request.originalUrl,
    statusCode,
  };
  const requestId = readRequestId(request);

  return requestId === undefined
    ? context
    : { ...context, requestId };
}

function readRequestId(request: Request): string | undefined {
  const headerValue = request.headers["x-request-id"];
  const candidate = Array.isArray(headerValue)
    ? headerValue[0]
    : headerValue;

  if (typeof candidate !== "string") {
    return undefined;
  }

  const requestId = candidate.trim();
  return requestId.length > 0 ? requestId : undefined;
}

function logErrorSafely(
  errorLogger: ErrorLogger,
  error: unknown,
  context: ErrorLogContext,
): void {
  try {
    errorLogger.logError(error, context);
  } catch {
    // El fallo del registrador no debe impedir una respuesta HTTP controlada.
  }
}

// === ARCHIVO: src/adapters/inbound/http/console-error-logger.ts ===
import type {
  ErrorLogContext,
  ErrorLogger,
  ErrorLogEntry,
} from "../../../domain/ports/error-logger";

export type ConsoleErrorWriter = Pick<Console, "error">;

export class ConsoleErrorLogger implements ErrorLogger {
  private readonly writer: ConsoleErrorWriter;

  constructor(writer: ConsoleErrorWriter = console) {
    this.writer = writer;
  }

  logError(error: unknown, context: ErrorLogContext = {}): void {
    const entry: ErrorLogEntry = {
      error,
      context,
      occurredAt: new Date().toISOString(),
    };
    const method = entry.context.method ?? "UNKNOWN";
    const path = entry.context.path ?? "unknown-path";
    const statusCode = entry.context.statusCode ?? 500;
    const requestId = entry.context.requestId ?? "no-request-id";

    this.writer.error(
      `[catalog-api] ${entry.occurredAt} ${method} ${path} status=${statusCode} requestId=${requestId}`,
      entry.error,
    );
  }
}

export function createConsoleErrorLogger(
  writer?: ConsoleErrorWriter,
): ConsoleErrorLogger {
  return new ConsoleErrorLogger(writer);
}

export { ConsoleErrorLogger as ConsoleErrorLoggerAdapter };
export default ConsoleErrorLogger;

// === ARCHIVO: src/app.ts ===
import express, {
  type ErrorRequestHandler,
  type Express,
  type RequestHandler,
} from "express";
import { ConsoleErrorLogger } from "./adapters/inbound/http/console-error-logger";
import { createErrorHandler } from "./adapters/inbound/http/error-http-adapter";
import { createProductRouter } from "./adapters/inbound/http/product-http-adapter";
import { InMemoryProductRepository } from "./adapters/outbound/persistence/in-memory-product-repository";
import { ProductCatalogService } from "./application/catalog/product-catalog-service";
import { mapErrorToHttpProblem } from "./application/errors/http-error-problem-mapper";
import { ProductRequestValidator } from "./application/validation/product-request-validator";
import { Product } from "./domain/models/product";
import { HttpProblem } from "./domain/models/http-problem";
import { ErrorLogger } from "./domain/ports/error-logger";
import { HttpErrorMapper } from "./domain/ports/http-error-mapper";
import { ProductCatalog } from "./domain/ports/product-catalog";
import { ProductRepository } from "./domain/ports/product-repository";
import { ProductRequestValidation } from "./domain/ports/product-request-validation";

export type ErrorMapperFunction = (error: unknown) => HttpProblem;

export interface AppDependencies {
  readonly productRepository?: ProductRepository;
  readonly productCatalog?: ProductCatalog;
  readonly productRequestValidation?: ProductRequestValidation;
  readonly errorLogger?: ErrorLogger;
  readonly errorMapper?: HttpErrorMapper;
  readonly mapError?: ErrorMapperFunction;
  readonly seedProducts?: readonly Product[];
}

type ProductAdapterContext = ProductCatalog &
  ProductRequestValidation & {
    readonly repository: ProductRepository;
    readonly productRepository: ProductRepository;
    readonly catalog: ProductCatalog;
    readonly productCatalog: ProductCatalog;
    readonly catalogService: ProductCatalog;
    readonly productCatalogService: ProductCatalog;
    readonly validator: ProductRequestValidation;
    readonly requestValidator: ProductRequestValidation;
    readonly productRequestValidator: ProductRequestValidation;
    readonly productRequestValidation: ProductRequestValidation;
  };

type ErrorAdapterContext = ErrorLogger &
  HttpErrorMapper &
  ErrorMapperFunction & {
    readonly logger: ErrorLogger;
    readonly errorLogger: ErrorLogger;
    readonly mapper: HttpErrorMapper;
    readonly errorMapper: HttpErrorMapper;
    readonly httpErrorMapper: HttpErrorMapper;
    readonly mapError: ErrorMapperFunction;
    readonly mapErrorToHttpProblem: ErrorMapperFunction;
  };

const DEFAULT_PRODUCTS: readonly Product[] = [
  Product.create({ id: 1, name: "Teclado mecánico", price: 249900, stock: 8 }),
  Product.create({ id: 2, name: "Mouse inalámbrico", price: 89900, stock: 15 }),
  Product.create({ id: 3, name: "Monitor 27 pulgadas", price: 899900, stock: 4 }),
];

function createHttpErrorMapper(mapError: ErrorMapperFunction): HttpErrorMapper {
  return {
    map: mapError,
    mapError,
    toHttpProblem: mapError,
    mapToHttpProblem: mapError,
    mapToProblem: mapError,
    mapErrorToHttpProblem: mapError,
    handle: mapError,
  };
}

function createCatalogPort(catalog: ProductCatalog): ProductCatalog {
  return {
    listProducts: (query) => catalog.listProducts(query),
    createProduct: (draft) => catalog.createProduct(draft),
    getProduct: (productId) => catalog.getProduct(productId),
    replaceProduct: (productId, draft) => catalog.replaceProduct(productId, draft),
    deleteProduct: (productId) => catalog.deleteProduct(productId),
    changeStock: (productId, delta) => catalog.changeStock(productId, delta),
  };
}

function createValidationPort(
  validator: ProductRequestValidation,
): ProductRequestValidation {
  return {
    validateListQuery: (query) => validator.validateListQuery(query),
    validateProductId: (productId) => validator.validateProductId(productId),
    validateCreateProduct: (body) => validator.validateCreateProduct(body),
    validateUpdateProduct: (body) => validator.validateUpdateProduct(body),
    validateStockAdjustment: (body) => validator.validateStockAdjustment(body),
  };
}

function createProductAdapterContext(
  repository: ProductRepository,
  catalog: ProductCatalog,
  validator: ProductRequestValidation,
): ProductAdapterContext {
  const catalogPort = createCatalogPort(catalog);
  const validationPort = createValidationPort(validator);

  return Object.assign(catalogPort, validationPort, {
    repository,
    productRepository: repository,
    catalog,
    productCatalog: catalog,
    catalogService: catalog,
    productCatalogService: catalog,
    validator,
    requestValidator: validator,
    productRequestValidator: validator,
    productRequestValidation: validator,
  }) as ProductAdapterContext;
}

function createErrorAdapterContext(
  errorLogger: ErrorLogger,
  errorMapper: HttpErrorMapper,
  mapError: ErrorMapperFunction,
): ErrorAdapterContext {
  const callableMapper = (error: unknown): HttpProblem => mapError(error);

  return Object.assign(callableMapper, errorMapper, {
    logError: (error: unknown, context?: Parameters<ErrorLogger["logError"]>[1]) =>
      errorLogger.logError(error, context),
    logger: errorLogger,
    errorLogger,
    mapper: errorMapper,
    errorMapper,
    httpErrorMapper: errorMapper,
    mapError,
    mapErrorToHttpProblem: mapError,
  }) as unknown as ErrorAdapterContext;
}

export function createApp(dependencies: AppDependencies = {}): Express {
  const repository =
    dependencies.productRepository ??
    new InMemoryProductRepository(dependencies.seedProducts ?? DEFAULT_PRODUCTS);

  const catalog =
    dependencies.productCatalog ?? new ProductCatalogService(repository);

  const requestValidation =
    dependencies.productRequestValidation ?? new ProductRequestValidator();

  type ErrorLoggerConstructor = new (logLevel?: string) => ErrorLogger;
  const errorLogger =
    dependencies.errorLogger ??
    new (ConsoleErrorLogger as unknown as ErrorLoggerConstructor)("info");

  const mapError: ErrorMapperFunction =
    dependencies.mapError ??
    ((error: unknown): HttpProblem => mapErrorToHttpProblem(error));

  const errorMapper =
    dependencies.errorMapper ?? createHttpErrorMapper(mapError);

  const productAdapterContext = createProductAdapterContext(
    repository,
    catalog,
    requestValidation,
  );
  const errorAdapterContext = createErrorAdapterContext(
    errorLogger,
    errorMapper,
    mapError,
  );

  const productRouterFactory = createProductRouter as unknown as (
    first: ProductAdapterContext,
    second: ProductAdapterContext,
  ) => RequestHandler;

  const errorHandlerFactory = createErrorHandler as unknown as (
    first: ErrorAdapterContext,
    second: ErrorAdapterContext,
  ) => ErrorRequestHandler;

  const application = express();
  application.disable("x-powered-by");
  application.use(express.json({ limit: "1mb" }));
  application.use(
    "/products",
    productRouterFactory(productAdapterContext, productAdapterContext),
  );
  application.use(
    errorHandlerFactory(errorAdapterContext, errorAdapterContext),
  );

  return application;
}

export const app: Express = createApp();

export default app;

// === ARCHIVO: src/server.ts ===
import type { Server } from "node:http";
import { createApp } from "./app";
import { loadEnvironment, type AppEnvironment } from "./config/env";

type EnvironmentLoader = (source?: NodeJS.ProcessEnv) => AppEnvironment;

let runningServer: Server | undefined;

export function startServer(): Server {
  if (runningServer !== undefined) {
    return runningServer;
  }

  const environment = (loadEnvironment as unknown as EnvironmentLoader)(
    process.env,
  );
  const application = createApp();
  const server = application.listen(environment.port, environment.host);

  runningServer = server;

  server.once("listening", () => {
    console.log(
      `API de catálogo escuchando en http://${environment.host}:${environment.port} [${environment.nodeEnv}]`,
    );
  });

  server.once("error", (error: Error) => {
    runningServer = undefined;
    console.error("No fue posible iniciar el servidor HTTP", error);
  });

  return server;
}

export async function stopServer(): Promise<void> {
  const server = runningServer;
  if (server === undefined) {
    return;
  }

  runningServer = undefined;
  if (!server.listening) {
    return;
  }

  await new Promise<void>((resolve, reject) => {
    server.close((error?: Error) => {
      if (error !== undefined) {
        reject(error);
        return;
      }
      resolve();
    });
  });
}

const mainModulePath = require.main?.filename ?? "";
const startedFromMain = /(?:^|[\\/])main\.[jt]s$/.test(mainModulePath);

if (require.main === module || startedFromMain) {
  startServer();
}
```
