/**
 * Error de dominio que indica que el catálogo no contiene el producto pedido.
 * No conoce ni expone detalles del mecanismo de persistencia utilizado.
 */
export class ProductNotFoundError extends Error {
  readonly code = "PRODUCT_NOT_FOUND";
  readonly status = 404;
  readonly productId: string;

  constructor(productId: string | number, message?: string) {
    const normalizedProductId = String(productId);

    super(
      message ??
        `No se encontró el producto con identificador ${normalizedProductId}`,
    );

    this.name = "ProductNotFoundError";
    this.productId = normalizedProductId;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}