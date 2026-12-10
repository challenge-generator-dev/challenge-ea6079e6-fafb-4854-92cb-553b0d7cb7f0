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