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