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