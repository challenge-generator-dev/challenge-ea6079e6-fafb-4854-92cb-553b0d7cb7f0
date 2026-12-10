export interface InsufficientStockErrorProps {
  productId?: string | number;
  currentStock?: number;
  availableStock?: number;
  delta?: number;
  requestedDelta?: number;
  resultingStock?: number;
  message?: string;
}

interface ParsedInsufficientStockError {
  message?: string;
  productId?: string | number;
  currentStock?: number;
  availableStock?: number;
  requestedDelta?: number;
  resultingStock?: number;
}

export class InsufficientStockError extends Error {
  readonly code = "INSUFFICIENT_STOCK";
  readonly productId?: string | number;
  readonly currentStock?: number;
  readonly availableStock?: number;
  readonly requestedDelta?: number;
  readonly resultingStock?: number;

  constructor(...args: unknown[]) {
    const parsed = parseConstructorArgs(args);
    super(parsed.message ?? buildDefaultMessage(parsed.productId));
    this.name = "InsufficientStockError";
    this.productId = parsed.productId;
    this.currentStock = parsed.currentStock;
    this.availableStock = parsed.availableStock ?? parsed.currentStock;
    this.requestedDelta = parsed.requestedDelta;
    this.resultingStock = parsed.resultingStock;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

function parseConstructorArgs(args: readonly unknown[]): ParsedInsufficientStockError {
  const parsed: ParsedInsufficientStockError = {};
  const strings: string[] = [];
  const numbers: number[] = [];

  for (const arg of args) {
    if (typeof arg === "string") {
      strings.push(arg);
    } else if (typeof arg === "number" && Number.isFinite(arg)) {
      numbers.push(arg);
    } else if (isErrorProps(arg)) {
      mergeProps(parsed, arg);
    }
  }

  if (strings.length === 1 && numbers.length === 0) {
    parsed.message = parsed.message ?? strings[0];
  } else if (strings.length > 0) {
    parsed.productId = parsed.productId ?? strings[0];
    if (strings.length > 1) {
      parsed.message = parsed.message ?? strings[1];
    }
  }

  const pending = [...numbers];
  if (parsed.productId === undefined && pending.length >= 3) {
    parsed.productId = pending.shift();
  }
  if (parsed.currentStock === undefined && pending.length > 0) {
    parsed.currentStock = pending.shift();
  }
  if (parsed.requestedDelta === undefined && pending.length > 0) {
    parsed.requestedDelta = pending.shift();
  }
  if (
    parsed.resultingStock === undefined &&
    parsed.currentStock !== undefined &&
    parsed.requestedDelta !== undefined
  ) {
    parsed.resultingStock = parsed.currentStock + parsed.requestedDelta;
  }

  return parsed;
}

function isErrorProps(value: unknown): value is InsufficientStockErrorProps {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergeProps(target: ParsedInsufficientStockError, props: InsufficientStockErrorProps): void {
  target.productId = target.productId ?? props.productId;
  target.currentStock = target.currentStock ?? props.currentStock;
  target.availableStock = target.availableStock ?? props.availableStock;
  target.requestedDelta = target.requestedDelta ?? props.requestedDelta ?? props.delta;
  target.resultingStock = target.resultingStock ?? props.resultingStock;
  target.message = target.message ?? props.message;
}

function buildDefaultMessage(productId: string | number | undefined): string {
  if (productId === undefined) {
    return "El ajuste solicitado dejaría el stock del producto por debajo de cero";
  }
  return `El producto ${productId} no tiene stock suficiente para aplicar el ajuste solicitado`;
}