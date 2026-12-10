// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { InsufficientStockError } from "../../domain/errors/insufficient-stock-error";
import { ProductNotFoundError } from "../../domain/errors/product-not-found-error";
import { ProductDraft } from "../../domain/models/product-draft";
import { ProductListQuery } from "../../domain/models/product-list-query";
import { ProductPage, paginateProducts } from "../../domain/models/product-page";
import { Product, hasAvailableStock } from "../../domain/models/product";
import { ProductCatalog } from "../../domain/ports/product-catalog";
import { ProductRepository } from "../../domain/ports/product-repository";

type CatalogRepository = Pick<ProductRepository, "findAll" | "findById" | "save"> & {
  nextIdentity?: () => Promise<number>;
  create?: (product: Product) => Promise<Product>;
  deleteById?: (productId: string) => Promise<Product | null>;
};

/**
 * Caso de uso del catálogo. Orquesta reglas de disponibilidad, paginación y
 * stock usando únicamente los puertos del dominio; no conoce HTTP ni el
 * almacenamiento concreto.
 */
export class ProductCatalogService
  implements Pick<ProductCatalog, "listProducts" | "getProduct" | "changeStock">
{
  constructor(private readonly productRepository: CatalogRepository) {}

  async listProducts(query: ProductListQuery): Promise<ProductPage> {
    throw new Error('TODO(reto): listProducts');
  }

  async getProduct(productId: string): Promise<Product> {
    throw new Error('TODO(reto): getProduct');
  }

  async changeStock(productId: string, delta: number): Promise<Product> {
    throw new Error('TODO(reto): changeStock');
  }

  async createProduct(draft: ProductDraft): Promise<Product> {
    throw new Error('TODO(reto): createProduct');
  }

  async replaceProduct(productId: string, draft: ProductDraft): Promise<Product> {
    throw new Error('TODO(reto): replaceProduct');
  }

  async deleteProduct(productId: string): Promise<Product> {
    throw new Error('TODO(reto): deleteProduct');
  }

  private requireCrudRepository(): CatalogRepository {
    throw new Error('TODO(reto): requireCrudRepository');
  }
}