/** Forma común de los cuerpos que modifican los datos comerciales de un producto. */
export interface ProductMutationRequestFields {
  readonly name: string;
  readonly price: number;
  readonly stock: number;
}

export type CreateProductRequestProps = ProductMutationRequestFields;
export type UpdateProductRequestProps = ProductMutationRequestFields;

export interface StockAdjustmentRequestProps {
  readonly delta: number;
}

/**
 * DTO de entrada para POST /products. No contiene identidad ni reglas de negocio:
 * la validación y la creación del modelo pertenecen al núcleo de la aplicación.
 */
export class CreateProductRequest {
  readonly name: string;
  readonly price: number;
  readonly stock: number;

  constructor(props: CreateProductRequestProps);
  constructor(name: string, price: number, stock: number);
  constructor(
    nameOrProps: string | CreateProductRequestProps,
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
}

/** DTO de entrada para PUT /products/:productId. */
export class UpdateProductRequest {
  readonly name: string;
  readonly price: number;
  readonly stock: number;

  constructor(props: UpdateProductRequestProps);
  constructor(name: string, price: number, stock: number);
  constructor(
    nameOrProps: string | UpdateProductRequestProps,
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
}

/** DTO de entrada para PATCH /products/:productId/stock. */
export class StockAdjustmentRequest {
  readonly delta: number;

  constructor(delta: number);
  constructor(props: StockAdjustmentRequestProps);
  constructor(deltaOrProps: number | StockAdjustmentRequestProps) {
    this.delta =
      typeof deltaOrProps === "number" ? deltaOrProps : deltaOrProps.delta;
  }
}

export type CreateProductRequestDto = CreateProductRequest;
export type UpdateProductRequestDto = UpdateProductRequest;
export type StockAdjustmentRequestDto = StockAdjustmentRequest;

export type CreateProductDto = CreateProductRequest;
export type UpdateProductDto = UpdateProductRequest;
export type StockAdjustmentDto = StockAdjustmentRequest;

export type ProductMutationRequestDto =
  | CreateProductRequestDto
  | UpdateProductRequestDto;