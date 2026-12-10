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