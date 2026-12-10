// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductNotFoundError } from "../../../domain/errors/product-not-found-error";
import { Product, cloneProduct } from "../../../domain/models/product";
import { ProductRepository } from "../../../domain/ports/product-repository";

/**
 * Adaptador de persistencia en memoria. Mantiene la semilla bajo control del
 * adaptador y entrega copias en cada lectura para que los consumidores no
 * puedan mutar el inventario almacenado.
 */
export class InMemoryProductRepository
  implements Pick<ProductRepository, "findAll" | "findById" | "save">
{
  private readonly products = new Map<number, Product>();

  constructor(seed: readonly Product[] = []) {
    for (const product of seed) {
      this.products.set(product.id, cloneProduct(product));
    }
  }

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async findById(productId: string | number): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async save(product: Product): Promise<Product> {
    throw new Error('TODO(reto): save');
  }

  async nextIdentity(): Promise<number> {
    throw new Error('TODO(reto): nextIdentity');
  }

  async create(product: Product): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async deleteById(productId: string | number): Promise<Product | null> {
    throw new Error('TODO(reto): deleteById');
  }

  private resolveKey(productId: string | number): number | undefined {
    throw new Error('TODO(reto): resolveKey');
  }
}