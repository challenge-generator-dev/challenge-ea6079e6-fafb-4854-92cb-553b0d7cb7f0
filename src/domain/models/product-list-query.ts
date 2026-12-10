export const DEFAULT_PRODUCT_PAGE = 1;
export const DEFAULT_PRODUCT_PAGE_SIZE = 10;
export const MAX_PRODUCT_PAGE_SIZE = 100;

export interface ProductListQueryProps {
  page: number;
  pageSize: number;
  availableOnly: boolean;
}

export type ProductListQueryInput = Partial<ProductListQueryProps>;

export class ProductListQuery {
  readonly page: number;
  readonly pageSize: number;
  readonly availableOnly: boolean;

  constructor();
  constructor(props: ProductListQueryInput);
  constructor(page: number, pageSize?: number, availableOnly?: boolean);
  constructor(
    pageOrProps: number | ProductListQueryInput = DEFAULT_PRODUCT_PAGE,
    pageSize: number = DEFAULT_PRODUCT_PAGE_SIZE,
    availableOnly: boolean = false,
  ) {
    const input: ProductListQueryInput =
      typeof pageOrProps === "number"
        ? { page: pageOrProps, pageSize, availableOnly }
        : pageOrProps;

    this.page = normalizePage(input.page);
    this.pageSize = normalizePageSize(input.pageSize);
    this.availableOnly = input.availableOnly === true;
  }

  static from(props?: ProductListQueryInput): ProductListQuery;
  static from(page: number, pageSize?: number, availableOnly?: boolean): ProductListQuery;
  static from(
    pageOrProps?: number | ProductListQueryInput,
    pageSize?: number,
    availableOnly?: boolean,
  ): ProductListQuery {
    if (typeof pageOrProps === "number") {
      return new ProductListQuery(pageOrProps, pageSize, availableOnly);
    }
    return new ProductListQuery(pageOrProps ?? {});
  }

  static create(props: ProductListQueryInput = {}): ProductListQuery {
    return new ProductListQuery(props);
  }
}

export function normalizePage(value: number | undefined): number {
  if (value === undefined || !Number.isSafeInteger(value) || value < 1) {
    return DEFAULT_PRODUCT_PAGE;
  }
  return value;
}

export function normalizePageSize(value: number | undefined): number {
  if (value === undefined || !Number.isSafeInteger(value) || value < 1) {
    return DEFAULT_PRODUCT_PAGE_SIZE;
  }
  return Math.min(value, MAX_PRODUCT_PAGE_SIZE);
}

export function createProductListQuery(
  input: ProductListQueryInput = {},
): ProductListQuery {
  return new ProductListQuery({
    page: normalizePage(input.page),
    pageSize: normalizePageSize(input.pageSize),
    availableOnly: input.availableOnly === true,
  });
}