"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/catalog/ProductCard";
import { useRecentlyViewedStore } from "@/stores/recentlyViewed";
import type { CatalogProduct } from "@/types/product";

export function RecentlyViewed({ excludeId }: { excludeId: string }) {
  const ids = useRecentlyViewedStore((s) => s.ids).filter((id) => id !== excludeId);
  const [products, setProducts] = useState<CatalogProduct[]>([]);

  useEffect(() => {
    if (ids.length === 0) {
      setProducts([]);
      return;
    }
    fetch(`/api/products/compare?ids=${ids.slice(0, 4).join(",")}`)
      .then((r) => r.json())
      .then(setProducts);
  }, [ids.join(",")]);

  if (products.length === 0) return null;

  return (
    <section className="mt-12 border-t border-[var(--border)] pt-10">
      <h2 className="section-title">Вы недавно смотрели</h2>
      <div className="mt-4 grid grid-cols-2 gap-2 min-[400px]:gap-3 sm:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} mainSlug="mebel" />
        ))}
      </div>
    </section>
  );
}
