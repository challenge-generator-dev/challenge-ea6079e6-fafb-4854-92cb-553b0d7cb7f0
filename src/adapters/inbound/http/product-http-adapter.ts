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