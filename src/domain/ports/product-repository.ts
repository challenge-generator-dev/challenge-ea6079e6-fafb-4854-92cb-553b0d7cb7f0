import { Product } from "../models/product";

export interface ProductRepository {
  findAll(): Promise<Product[]>;
  findById(productId: string | number): Promise<Product | null>;
  save(product: Product): Promise<Product>;
  nextIdentity?(): Promise<number>;
  create?(product: Product): Promise<Product>;
  deleteById?(productId: string | number): Promise<Product | null>;
}