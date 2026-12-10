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