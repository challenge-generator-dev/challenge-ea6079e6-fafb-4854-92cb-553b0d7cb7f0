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