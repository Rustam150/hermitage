import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { MainCategory, Prisma, StockStatus, Country } from "@/generated/prisma/client";

export type ProductFilters = {
  mainCategory?: MainCategory;
  roomSlug?: string;
  productTypeSlug?: string;
  brandId?: string;
  factoryId?: string;
  country?: Country;
  color?: string;
  material?: string;
  stockStatus?: StockStatus;
  minPrice?: number;
  maxPrice?: number;
  isNew?: boolean;
  isSale?: boolean;
  search?: string;
};

export function buildProductWhere(filters: ProductFilters): Prisma.ProductWhereInput {
  const where: Prisma.ProductWhereInput = {};

  if (filters.mainCategory) {
    where.category = { mainType: filters.mainCategory };
  }
  if (filters.roomSlug) where.roomSlug = filters.roomSlug;
  if (filters.productTypeSlug) where.productTypeSlug = filters.productTypeSlug;
  if (filters.brandId) where.brandId = filters.brandId;
  if (filters.factoryId) where.factoryId = filters.factoryId;
  if (filters.country) where.country = filters.country;
  if (filters.color) where.color = { contains: filters.color };
  if (filters.material) where.material = { contains: filters.material };
  if (filters.stockStatus) where.stockStatus = filters.stockStatus;
  if (filters.isNew) where.isNew = true;
  if (filters.isSale) where.isSale = true;

  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    where.price = {};
    if (filters.minPrice !== undefined) where.price.gte = filters.minPrice;
    if (filters.maxPrice !== undefined) where.price.lte = filters.maxPrice;
  }

  if (filters.search) {
    where.OR = [
      { name: { contains: filters.search } },
      { description: { contains: filters.search } },
    ];
  }

  return where;
}

/** Лёгкий include для списков — без specs, быстрее */
const productListInclude = {
  images: { orderBy: { sortOrder: "asc" as const }, take: 3 },
  brand: { select: { id: true, name: true, slug: true } },
  factory: { select: { id: true, name: true, slug: true, country: true } },
  category: { select: { id: true, name: true, slug: true, mainType: true } },
};

const productDetailInclude = {
  images: { orderBy: { sortOrder: "asc" as const } },
  brand: true,
  factory: true,
  category: true,
  specs: true,
};

async function fetchProducts(filters: ProductFilters, page: number, limit: number) {
  const where = buildProductWhere(filters);
  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: productListInclude,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.product.count({ where }),
  ]);
  return { items, total, pages: Math.ceil(total / limit) };
}

export async function getProducts(filters: ProductFilters, page = 1, limit = 12) {
  const cacheKey = JSON.stringify({ filters, page, limit });
  return unstable_cache(
    () => fetchProducts(filters, page, limit),
    ["products-list", cacheKey],
    { revalidate: 60, tags: ["products"] }
  )();
}

async function fetchProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: productDetailInclude,
  });
}

export async function getProductBySlug(slug: string) {
  return unstable_cache(
    () => fetchProductBySlug(slug),
    ["product", slug],
    { revalidate: 120, tags: ["products", `product-${slug}`] }
  )();
}

async function fetchSimilarProducts(productId: string, categoryId: string, limit: number) {
  return prisma.product.findMany({
    where: { categoryId, id: { not: productId } },
    include: productListInclude,
    take: limit,
  });
}

export async function getSimilarProducts(
  productId: string,
  categoryId: string,
  limit = 4
) {
  return unstable_cache(
    () => fetchSimilarProducts(productId, categoryId, limit),
    ["similar", productId, categoryId],
    { revalidate: 120, tags: ["products"] }
  )();
}

async function fetchFilterOptions(mainCategory?: MainCategory) {
  const categoryFilter = mainCategory
    ? { category: { mainType: mainCategory } }
    : {};

  const [brands, factories, colors, materials] = await Promise.all([
    prisma.brand.findMany({
      where: { products: { some: categoryFilter } },
      orderBy: { name: "asc" },
      select: { id: true, name: true, slug: true },
    }),
    prisma.factory.findMany({
      where: { products: { some: categoryFilter } },
      orderBy: { name: "asc" },
      select: { id: true, name: true, slug: true, country: true },
    }),
    prisma.product.findMany({
      where: { ...categoryFilter, color: { not: null } },
      select: { color: true },
      distinct: ["color"],
    }),
    prisma.product.findMany({
      where: { ...categoryFilter, material: { not: null } },
      select: { material: true },
      distinct: ["material"],
    }),
  ]);

  return {
    brands,
    factories,
    colors: colors.map((c) => c.color!).filter(Boolean),
    materials: materials.map((m) => m.material!).filter(Boolean),
  };
}

export async function getFilterOptions(mainCategory?: MainCategory) {
  return unstable_cache(
    () => fetchFilterOptions(mainCategory),
    ["filter-options", mainCategory ?? "all"],
    { revalidate: 300, tags: ["products"] }
  )();
}

export function getProductPath(
  mainSlug: string,
  roomSlug?: string | null,
  productSlug?: string
): string {
  const parts = [mainSlug];
  if (roomSlug) parts.push(roomSlug);
  if (productSlug) parts.push(productSlug);
  return `/${parts.join("/")}`;
}

export async function getHomeStats() {
  return unstable_cache(
    async () => {
      const [productCount, inStockCount, onOrderCount, newProducts, saleProducts] =
        await Promise.all([
          prisma.product.count(),
          prisma.product.count({ where: { stockStatus: "IN_STOCK" } }),
          prisma.product.count({ where: { stockStatus: "ON_ORDER" } }),
          prisma.product.findMany({
            where: { isNew: true },
            include: productListInclude,
            take: 12,
          }),
          prisma.product.findMany({
            where: { isSale: true },
            include: productListInclude,
            take: 12,
          }),
        ]);
      return { productCount, inStockCount, onOrderCount, newProducts, saleProducts };
    },
    ["home-stats"],
    { revalidate: 60, tags: ["products"] }
  )();
}
