export interface ProductProps {
  id: number;
  name: string;
  price: number;
  stock: number;
}

export class Product {
  readonly id: number;
  readonly name: string;
  readonly price: number;
  readonly stock: number;

  constructor(props: ProductProps);
  constructor(id: number, name: string, price: number, stock: number);
  constructor(
    idOrProps: number | ProductProps,
    name?: string,
    price?: number,
    stock?: number,
  ) {
    if (typeof idOrProps === "number") {
      this.id = idOrProps;
      this.name = name ?? "";
      this.price = price ?? 0;
      this.stock = stock ?? 0;
      return;
    }

    this.id = idOrProps.id;
    this.name = idOrProps.name;
    this.price = idOrProps.price;
    this.stock = idOrProps.stock;
  }

  static from(props: ProductProps): Product {
    return new Product(props);
  }

  static create(props: ProductProps): Product {
    assertValidProduct(props);
    return new Product({
      id: props.id,
      name: props.name.trim(),
      price: props.price,
      stock: props.stock,
    });
  }
}

export function assertValidProduct(product: ProductProps): void {
  if (!Number.isSafeInteger(product.id) || product.id <= 0) {
    throw new RangeError("El identificador del producto debe ser un entero positivo");
  }

  if (typeof product.name !== "string" || product.name.trim().length === 0) {
    throw new TypeError("El nombre del producto es obligatorio");
  }

  if (!Number.isFinite(product.price) || product.price < 0) {
    throw new RangeError("El precio del producto debe ser un número mayor o igual que cero");
  }

  if (!Number.isSafeInteger(product.stock) || product.stock < 0) {
    throw new RangeError("El stock del producto debe ser un entero mayor o igual que cero");
  }
}

export function cloneProduct(product: Product): Product {
  return new Product({
    id: product.id,
    name: product.name,
    price: product.price,
    stock: product.stock,
  });
}

export function hasAvailableStock(product: Product): boolean {
  return product.stock > 0;
}