"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, GitCompare, Eye, ShoppingCart } from "lucide-react";
import { formatPrice, cn } from "@/lib/utils";
import { COUNTRY_LABELS, STOCK_LABELS } from "@/lib/constants";
import { useCartStore } from "@/stores/cart";
import { useFavoritesStore } from "@/stores/favorites";
import { useCompareStore } from "@/stores/compare";
import type { CatalogProduct } from "@/types/product";

type Props = {
  product: CatalogProduct;
  mainSlug: string;
  onQuickView?: (product: CatalogProduct) => void;
};

export function ProductCard({ product, mainSlug, onQuickView }: Props) {
  const image = product.images[0]?.url ?? "/placeholder-product.svg";
  const href = `/product/${product.slug}`;
  const isFavorite = useFavoritesStore((s) => s.has(product.id));
  const toggleFavorite = useFavoritesStore((s) => s.toggle);
  const toggleCompare = useCompareStore((s) => s.toggle);
  const addToCart = useCartStore((s) => s.addItem);
  const outOfStock = product.stockStatus === "ON_ORDER";

  return (
    <article className="card-product group relative flex flex-col overflow-hidden">
      <div className="relative aspect-square overflow-hidden bg-[#f5f5f5]">
        <Link href={href} prefetch className="block h-full w-full">
          <Image
            src={image}
            alt={product.images[0]?.alt ?? product.name}
            fill
            loading="lazy"
            className="object-cover transition duration-300 group-hover:scale-105"
            sizes="(max-width: 480px) 45vw, (max-width: 768px) 33vw, 20vw"
          />
        </Link>
        {product.isNew && (
          <span className="badge-new absolute left-2 top-2 px-2 py-0.5 text-[10px] uppercase">
            Новинка
          </span>
        )}
        {product.isSale && product.salePercent && (
          <span className="badge-sale absolute right-2 top-2 px-2 py-0.5 text-xs">
            −{product.salePercent}%
          </span>
        )}
        <div className="absolute bottom-2 right-2 flex gap-1 opacity-0 transition group-hover:opacity-100">
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="rounded-lg bg-white p-2 shadow-md hover:bg-gray-50"
              aria-label="Быстрый просмотр"
            >
              <Eye className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => toggleFavorite(product.id)}
            className={cn(
              "rounded-lg bg-white p-2 shadow-md hover:bg-gray-50",
              isFavorite && "text-[var(--brand)]"
            )}
            aria-label="В избранное"
          >
            <Heart className="h-4 w-4" fill={isFavorite ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            className="rounded-lg bg-white p-2 shadow-md hover:bg-gray-50"
            aria-label="Сравнить"
          >
            <GitCompare className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3">
        {product.brand && (
          <p className="text-[10px] font-semibold uppercase text-[#757575]">
            {product.brand.name}
          </p>
        )}
        <Link
          href={href}
          className="mt-1 line-clamp-2 text-sm font-medium leading-snug hover:text-[var(--brand)]"
        >
          {product.name}
        </Link>
        <p
          className={cn(
            "mt-1.5 text-xs font-medium",
            outOfStock ? "text-amber-600" : "text-green-600"
          )}
        >
          {STOCK_LABELS[product.stockStatus]}
        </p>
        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2">
            {product.comparePrice && (
              <span className="text-xs text-[#999] line-through">
                {formatPrice(product.comparePrice)}
              </span>
            )}
            <p className="text-lg font-bold text-[#1a1a1a]">{formatPrice(product.price)}</p>
          </div>
          <button
            type="button"
            disabled={outOfStock}
            onClick={() =>
              addToCart({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                image,
              })
            }
            className="btn-brand mt-2 flex w-full items-center justify-center gap-2 py-2 text-xs disabled:cursor-not-allowed disabled:!bg-gray-300"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            В корзину
          </button>
        </div>
      </div>
    </article>
  );
}
