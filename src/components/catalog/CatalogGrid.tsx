"use client";

import { useState } from "react";
import { ProductCard } from "./ProductCard";
import { QuickViewModal } from "./QuickViewModal";
import type { CatalogProduct } from "@/types/product";

export function CatalogGrid({
  products,
  mainSlug,
}: {
  products: CatalogProduct[];
  mainSlug: string;
}) {
  const [quickView, setQuickView] = useState<CatalogProduct | null>(null);

  if (products.length === 0) {
    return (
      <p className="col-span-full py-12 text-center text-stone-500">
        По выбранным фильтрам товары не найдены.
      </p>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            mainSlug={mainSlug}
            onQuickView={setQuickView}
          />
        ))}
      </div>
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </>
  );
}
