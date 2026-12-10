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