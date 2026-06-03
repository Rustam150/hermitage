"use client";

import { useEffect, useState } from "react";
import { useFavoritesStore } from "@/stores/favorites";
import { ProductCard } from "@/components/catalog/ProductCard";
import type { Product, ProductImage, Brand, Factory } from "@/generated/prisma/client";

type ProductWithRelations = Product & {
  images: ProductImage[];
  brand: Brand | null;
  factory: Factory | null;
};

export default function FavoritesPage() {
  const ids = useFavoritesStore((s) => s.ids);
  const [products, setProducts] = useState<ProductWithRelations[]>([]);

  useEffect(() => {
    if (ids.length === 0) {
      setProducts([]);
      return;
    }
    fetch(`/api/products/compare?ids=${ids.join(",")}`)
      .then((r) => r.json())
      .then(setProducts);
  }, [ids]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <h1 className="font-serif text-3xl">Избранное</h1>
      {products.length === 0 ? (
        <p className="mt-8 text-stone-500">Список пуст</p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} mainSlug="mebel" />
          ))}
        </div>
      )}
    </div>
  );
}
