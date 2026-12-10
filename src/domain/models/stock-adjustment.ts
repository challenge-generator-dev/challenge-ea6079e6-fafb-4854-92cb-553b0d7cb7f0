export interface StockAdjustmentProps {
  delta: number;
}

export class StockAdjustment {
  readonly delta: number;

  constructor(delta: number);
  constructor(props: StockAdjustmentProps);
  constructor(deltaOrProps: number | StockAdjustmentProps) {
    this.delta = typeof deltaOrProps === "number" ? deltaOrProps : deltaOrProps.delta;
  }

  static from(delta: number): StockAdjustment {
    return new StockAdjustment(delta);
  }

  static create(delta: number): StockAdjustment {
    assertValidStockDelta(delta);
    return new StockAdjustment(delta);
  }
}

export function assertValidStockDelta(delta: number): void {
  if (!Number.isSafeInteger(delta)) {
    throw new RangeError("El ajuste de stock debe ser un número entero");
  }
}

export function isStockIncrease(adjustment: StockAdjustment): boolean {
  return adjustment.delta > 0;
}

export function isStockDecrease(adjustment: StockAdjustment): boolean {
  return adjustment.delta < 0;
}

export function projectStockAfterAdjustment(
  currentStock: number,
  adjustment: StockAdjustment,
): number {
  if (!Number.isSafeInteger(currentStock) || currentStock < 0) {
    throw new RangeError("El stock actual debe ser un entero mayor o igual que cero");
  }

  assertValidStockDelta(adjustment.delta);
  const projectedStock = currentStock + adjustment.delta;

  if (!Number.isSafeInteger(projectedStock) || projectedStock < 0) {
    throw new RangeError("El ajuste produciría un stock negativo o fuera del rango permitido");
  }

  return projectedStock;
}