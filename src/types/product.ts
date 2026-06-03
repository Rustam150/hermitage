import type { Product, ProductImage, Country, StockStatus, MainCategory } from "@/generated/prisma/client";

/** Тип для карточек каталога (облегчённый запрос из БД) */
export type CatalogProduct = Product & {
  images: Pick<ProductImage, "id" | "url" | "alt" | "sortOrder" | "productId">[];
  brand: { id: string; name: string; slug: string } | null;
  factory: { id: string; name: string; slug: string; country: Country | null } | null;
  category?: { id: string; name: string; slug: string; mainType: MainCategory };
};
