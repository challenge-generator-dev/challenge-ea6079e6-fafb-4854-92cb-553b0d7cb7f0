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