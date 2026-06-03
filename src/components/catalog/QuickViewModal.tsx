"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { STOCK_LABELS } from "@/lib/constants";
import { useCartStore } from "@/stores/cart";
import type { CatalogProduct } from "@/types/product";

type Props = {
  product: CatalogProduct | null;
  onClose: () => void;
};

export function QuickViewModal({ product, onClose }: Props) {
  const addToCart = useCartStore((s) => s.addItem);

  if (!product) return null;

  const image = product.images[0]?.url ?? "/placeholder-product.svg";
  const outOfStock = product.stockStatus === "ON_ORDER";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-3xl overflow-auto rounded-lg bg-white md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 rounded-full bg-white p-2 shadow"
          aria-label="Закрыть"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="relative aspect-square bg-stone-100">
          <Image src={image} alt={product.name} fill className="object-cover" />
        </div>
        <div className="flex flex-col p-6">
          {product.brand && (
            <p className="text-xs uppercase text-stone-500">{product.brand.name}</p>
          )}
          <h2 className="mt-1 text-xl font-bold">{product.name}</h2>
          <p className="mt-2 text-sm text-stone-600 line-clamp-4">{product.description}</p>
          <p className="mt-2 text-sm">{STOCK_LABELS[product.stockStatus]}</p>
          {outOfStock && (
            <p className="mt-1 text-sm text-amber-700">Товар доступен под заказ</p>
          )}
          <p className="mt-4 text-2xl font-medium">{formatPrice(product.price)}</p>
          <div className="mt-auto flex gap-2 pt-6">
            <button
              type="button"
              disabled={outOfStock}
              onClick={() => {
                addToCart({
                  productId: product.id,
                  slug: product.slug,
                  name: product.name,
                  price: product.price,
                  image,
                });
                onClose();
              }}
              className="flex-1 btn-brand py-3 text-sm disabled:opacity-50"
            >
              В корзину
            </button>
            <a
              href={`/product/${product.slug}`}
              className="flex-1 rounded-full border border-stone-300 py-3 text-center text-sm hover:bg-stone-50"
            >
              Подробнее
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
