import { InMemoryProductRepository } from "../adapters/outbound/persistence/in-memory-product-repository";
import { ProductCatalogService } from "../application/catalog/product-catalog-service";
import { InsufficientStockError } from "../domain/errors/insufficient-stock-error";
import { ProductNotFoundError } from "../domain/errors/product-not-found-error";
import { Product } from "../domain/models/product";
import { ProductListQuery } from "../domain/models/product-list-query";

class InMemoryCatalogRepositoryDouble {
  private products: Product[];
  readonly savedProducts: Product[] = [];

  constructor(seed: readonly Product[] = []) {
    this.products = seed.map((product) => new Product(product));
  }

  async findAll(): Promise<Product[]> {
    return this.products.map((product) => new Product(product));
  }

  async findById(productId: string | number): Promise<Product | null> {
    const numericId = typeof productId === "number" ? productId : Number(productId);
    const product = this.products.find((candidate) => candidate.id === numericId);
    return product ? new Product(product) : null;
  }

  async save(product: Product): Promise<Product> {
    const persisted = new Product(product);
    this.savedProducts.push(new Product(persisted));

    const index = this.products.findIndex((candidate) => candidate.id === persisted.id);
    if (index >= 0) {
      this.products[index] = new Product(persisted);
    }

    return new Product(persisted);
  }
}

class FailingCatalogRepositoryDouble extends InMemoryCatalogRepositoryDouble {
  constructor(private readonly failure: Error) {
    super();
  }

  override async findAll(): Promise<Product[]> {
    throw this.failure;
  }
}

function makeProduct(id: number, stock: number): Product {
  return new Product({
    id,
    name: `Producto ${id}`,
    price: id * 10,
    stock,
  });
}

describe("ProductCatalogService", () => {
  it("Filtra y pagina los productos disponibles", async () => {
    const repository = new InMemoryCatalogRepositoryDouble([
      makeProduct(1, 5),
      makeProduct(2, 0),
      makeProduct(3, 2),
    ]);
    const service = new ProductCatalogService(repository);

    const result = await service.listProducts(
      new ProductListQuery({ page: 1, pageSize: 1, availableOnly: true }),
    );

    expect(result.items.map((product) => product.id)).toEqual([1]);
    expect(result.page).toBe(1);
    expect(result.pageSize).toBe(1);
    expect(result.totalItems).toBe(2);
    expect(result.totalPages).toBe(2);

    const storedProducts = await repository.findAll();
    expect(
      storedProducts.map((product) => ({ id: product.id, stock: product.stock })),
    ).toEqual([
      { id: 1, stock: 5 },
      { id: 2, stock: 0 },
      { id: 3, stock: 2 },
    ]);
  });

  it("Devuelve el detalle de un producto con stock", async () => {
    const repository = new InMemoryCatalogRepositoryDouble([makeProduct(7, 4)]);
    const service = new ProductCatalogService(repository);

    const result = await service.getProduct("7");

    expect(result).toBeInstanceOf(Product);
    expect(result).toMatchObject({ id: 7, stock: 4 });
  });

  it("Rechaza la consulta de un producto inexistente", async () => {
    const repository = new InMemoryCatalogRepositoryDouble([]);
    const service = new ProductCatalogService(repository);

    await expect(service.getProduct("999")).rejects.toBeInstanceOf(ProductNotFoundError);
    expect(repository.savedProducts).toHaveLength(0);
  });

  it("Descuenta stock sin volverlo negativo", async () => {
    const repository = new InMemoryCatalogRepositoryDouble([makeProduct(1, 5)]);
    const service = new ProductCatalogService(repository);

    const result = await service.changeStock("1", -2);

    expect(result).toMatchObject({ id: 1, stock: 3 });
    expect(repository.savedProducts).toHaveLength(1);
    expect(repository.savedProducts[0].stock).toBe(3);
  });

  it("Rechaza un ajuste que deja stock negativo", async () => {
    const repository = new InMemoryCatalogRepositoryDouble([makeProduct(1, 1)]);
    const service = new ProductCatalogService(repository);

    await expect(service.changeStock("1", -2)).rejects.toBeInstanceOf(
      InsufficientStockError,
    );
    expect(repository.savedProducts).toHaveLength(0);
  });

  it("Propaga un fallo de lectura del repositorio", async () => {
    const failure = new Error("fallo de lectura");
    const service = new ProductCatalogService(
      new FailingCatalogRepositoryDouble(failure),
    );

    await expect(service.listProducts(new ProductListQuery())).rejects.toBe(failure);
  });
});

describe("InMemoryProductRepository", () => {
  it("Entrega copias para proteger el inventario almacenado", async () => {
    const repository = new InMemoryProductRepository([makeProduct(1, 5)]);

    const products = await repository.findAll();
    const leakedProduct = products[0] as unknown as { stock: number };
    leakedProduct.stock = 99;

    const storedProduct = await repository.findById(1);
    expect(storedProduct?.stock).toBe(5);
  });

  it("Devuelve null cuando el producto no existe", async () => {
    const repository = new InMemoryProductRepository();

    await expect(repository.findById("999")).resolves.toBeNull();
  });

  it("Persiste el stock actualizado", async () => {
    const repository = new InMemoryProductRepository([makeProduct(7, 5)]);
    const updatedProduct = new Product({
      id: 7,
      name: "Producto 7",
      price: 70,
      stock: 3,
    });

    await repository.save(updatedProduct);

    const storedProduct = await repository.findById(7);
    expect(storedProduct?.stock).toBe(3);
  });

  it("Rechaza el guardado de un producto inexistente", async () => {
    const repository = new InMemoryProductRepository([makeProduct(1, 5)]);
    const missingProduct = new Product({
      id: 99,
      name: "Producto inexistente",
      price: 10,
      stock: 2,
    });

    await expect(repository.save(missingProduct)).rejects.toBeInstanceOf(
      ProductNotFoundError,
    );

    const storedProducts = await repository.findAll();
    expect(storedProducts).toHaveLength(1);
    expect(storedProducts[0]).toMatchObject({ id: 1, stock: 5 });
  });
});