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