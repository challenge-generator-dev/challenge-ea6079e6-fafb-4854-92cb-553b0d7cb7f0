import { Product } from "./product";
import { ProductListQuery } from "./product-list-query";

export interface ProductPageProps {
  items: readonly Product[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages?: number;
}

export class ProductPage {
  readonly items: Product[];
  readonly page: number;
  readonly pageSize: number;
  readonly totalItems: number;
  readonly totalPages: number;

  constructor(props: ProductPageProps);
  constructor(
    items: readonly Product[],
    page: number,
    pageSize: number,
    totalItems: number,
    totalPages?: number,
  );
  constructor(
    propsOrItems: ProductPageProps | readonly Product[],
    page?: number,
    pageSize?: number,
    totalItems?: number,
    totalPages?: number,
  ) {
    const props: ProductPageProps = Array.isArray(propsOrItems)
      ? {
          items: propsOrItems,
          page: page ?? 1,
          pageSize: pageSize ?? 1,
          totalItems: totalItems ?? propsOrItems.length,
          totalPages,
        }
      : (propsOrItems as ProductPageProps);

    this.page = normalizePositiveInteger(props.page, 1);
    this.pageSize = normalizePositiveInteger(props.pageSize, 1);
    this.totalItems = normalizeNonNegativeInteger(props.totalItems, 0);
    this.totalPages =
      props.totalPages === undefined
        ? calculateTotalPages(this.totalItems, this.pageSize)
        : normalizeNonNegativeInteger(props.totalPages, 0);
    this.items = props.items.map((item) => new Product(item));
  }

  static from(props: ProductPageProps): ProductPage {
    return new ProductPage(props);
  }
}

export function calculateTotalPages(totalItems: number, pageSize: number): number {
  if (totalItems <= 0 || pageSize <= 0) {
    return 0;
  }
  return Math.ceil(totalItems / pageSize);
}

export function createProductPage(
  items: readonly Product[],
  query: Pick<ProductListQuery, "page" | "pageSize">,
  totalItems: number,
): ProductPage {
  return new ProductPage({
    items,
    page: query.page,
    pageSize: query.pageSize,
    totalItems,
    totalPages: calculateTotalPages(totalItems, query.pageSize),
  });
}

export function paginateProducts(
  products: readonly Product[],
  query: Pick<ProductListQuery, "page" | "pageSize">,
): ProductPage {
  const start = (query.page - 1) * query.pageSize;
  const items = products.slice(start, start + query.pageSize);
  return createProductPage(items, query, products.length);
}

function normalizePositiveInteger(value: number, fallback: number): number {
  return Number.isSafeInteger(value) && value > 0 ? value : fallback;
}

function normalizeNonNegativeInteger(value: number, fallback: number): number {
  return Number.isSafeInteger(value) && value >= 0 ? value : fallback;
}