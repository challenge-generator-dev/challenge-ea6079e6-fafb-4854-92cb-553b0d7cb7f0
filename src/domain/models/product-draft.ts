import { Product } from "./product";

export interface ProductDraftProps {
  name: string;
  price: number;
  stock: number;
}

export class ProductDraft {
  readonly name: string;
  readonly price: number;
  readonly stock: number;

  constructor(props: ProductDraftProps);
  constructor(name: string, price: number, stock: number);
  constructor(
    nameOrProps: string | ProductDraftProps,
    price?: number,
    stock?: number,
  ) {
    if (typeof nameOrProps === "string") {
      this.name = nameOrProps;
      this.price = price ?? 0;
      this.stock = stock ?? 0;
      return;
    }

    this.name = nameOrProps.name;
    this.price = nameOrProps.price;
    this.stock = nameOrProps.stock;
  }

  static from(props: ProductDraftProps): ProductDraft {
    return new ProductDraft(props);
  }

  static create(props: ProductDraftProps): ProductDraft {
    assertValidProductDraft(props);
    return new ProductDraft({
      name: props.name.trim(),
      price: props.price,
      stock: props.stock,
    });
  }
}

export function assertValidProductDraft(draft: ProductDraftProps): void {
  if (typeof draft.name !== "string" || draft.name.trim().length === 0) {
    throw new TypeError("El nombre del producto es obligatorio");
  }

  if (!Number.isFinite(draft.price) || draft.price < 0) {
    throw new RangeError("El precio debe ser un número mayor o igual que cero");
  }

  if (!Number.isSafeInteger(draft.stock) || draft.stock < 0) {
    throw new RangeError("El stock debe ser un entero mayor o igual que cero");
  }
}

export function materializeProduct(draft: ProductDraft, id: number): Product {
  return Product.create({
    id,
    name: draft.name,
    price: draft.price,
    stock: draft.stock,
  });
}

export function cloneProductDraft(draft: ProductDraft): ProductDraft {
  return new ProductDraft({
    name: draft.name,
    price: draft.price,
    stock: draft.stock,
  });
}