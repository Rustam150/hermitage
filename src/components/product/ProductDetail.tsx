"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import { formatPrice, cn } from "@/lib/utils";
import { COUNTRY_LABELS, STOCK_LABELS } from "@/lib/constants";
import { useCartStore } from "@/stores/cart";
import { useFavoritesStore } from "@/stores/favorites";
import type {
  Product,
  ProductImage,
  ProductSpec,
  Brand,
  Factory,
  Category,
} from "@/generated/prisma/client";

type ProductFull = Product & {
  images: ProductImage[];
  specs: ProductSpec[];
  brand: Brand | null;
  factory: Factory | null;
  category: Category;
};

export function ProductDetail({ product }: { product: ProductFull }) {
  const [activeImage, setActiveImage] = useState(0);
  const [quickOrderOpen, setQuickOrderOpen] = useState(false);
  const addToCart = useCartStore((s) => s.addItem);
  const isFavorite = useFavoritesStore((s) => s.has(product.id));
  const toggleFavorite = useFavoritesStore((s) => s.toggle);

  const images = product.images.length
    ? product.images
    : [{ id: "0", url: "/placeholder-product.svg", alt: product.name, sortOrder: 0, productId: product.id }];
  const outOfStock = product.stockStatus === "ON_ORDER";

  async function handleQuickOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/orders/quick", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId: product.id,
        name: form.get("name"),
        phone: form.get("phone"),
      }),
    });
    if (res.ok) {
      setQuickOrderOpen(false);
      alert("Заявка принята! Менеджер свяжется с вами.");
    }
  }

  return (
    <div className="grid min-w-0 gap-6 sm:gap-8 lg:grid-cols-2">
      <div>
        <div className="relative aspect-square max-h-[70vh] overflow-hidden rounded-xl bg-slate-100 sm:max-h-none">
          <Image
            src={images[activeImage].url}
            alt={images[activeImage].alt ?? product.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        {images.length > 1 && (
          <div className="carousel-snap mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-hide sm:mt-4">
            {images.map((img, i) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setActiveImage(i)}
                className={cn(
                  "relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 sm:h-20 sm:w-20",
                  i === activeImage ? "border-[var(--brand)]" : "border-transparent opacity-70"
                )}
              >
                <Image
                  src={img.url}
                  alt={img.alt ?? ""}
                  fill
                  className="object-cover"
                  sizes="80px"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        {product.brand && (
          <p className="text-xs uppercase tracking-wide text-stone-500">{product.brand.name}</p>
        )}
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-2xl font-bold md:text-3xl">{product.name}</h1>
          <button
            type="button"
            onClick={() => toggleFavorite(product.id)}
            className={cn("rounded-full p-2", isFavorite && "text-red-600")}
            aria-label="Избранное"
          >
            <Heart className="h-6 w-6" fill={isFavorite ? "currentColor" : "none"} />
          </button>
        </div>

        <p
          className={cn(
            "mt-2 text-sm font-medium",
            outOfStock ? "text-amber-700" : "text-green-700"
          )}
        >
          {STOCK_LABELS[product.stockStatus]}
          {outOfStock && " — сроки уточняйте у менеджера"}
        </p>

        <div className="mt-4 flex items-baseline gap-3">
          {product.comparePrice && (
            <span className="text-lg text-stone-400 line-through">
              {formatPrice(product.comparePrice)}
            </span>
          )}
          <span className="text-3xl font-medium">{formatPrice(product.price)}</span>
        </div>

        <p className="mt-6 text-stone-600 leading-relaxed">{product.description}</p>

        <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
          {product.country && (
            <>
              <dt className="text-stone-500">Страна</dt>
              <dd>{COUNTRY_LABELS[product.country]}</dd>
            </>
          )}
          {product.factory && (
            <>
              <dt className="text-stone-500">Фабрика</dt>
              <dd>{product.factory.name}</dd>
            </>
          )}
          {product.color && (
            <>
              <dt className="text-stone-500">Цвет</dt>
              <dd>{product.color}</dd>
            </>
          )}
          {product.material && (
            <>
              <dt className="text-stone-500">Материал</dt>
              <dd>{product.material}</dd>
            </>
          )}
        </dl>

        <div className="mt-6 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
          <button
            type="button"
            disabled={outOfStock}
            onClick={() =>
              addToCart({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                image: images[0].url,
              })
            }
            className="btn-brand px-8 py-3 text-sm disabled:opacity-50"
          >
            В корзину
          </button>
          <button
            type="button"
            onClick={() => setQuickOrderOpen(true)}
            className="btn-brand-outline px-8 py-3 text-sm"
          >
            Быстрый заказ
          </button>
        </div>

        {quickOrderOpen && (
          <form
            onSubmit={handleQuickOrder}
            className="mt-6 rounded-lg border border-stone-200 p-4 space-y-3"
          >
            <p className="text-sm font-medium">Заказ в 1 клик</p>
            <input
              name="name"
              required
              placeholder="Ваше имя"
              className="w-full rounded border border-stone-200 px-3 py-2 text-sm"
            />
            <input
              name="phone"
              required
              placeholder="Телефон"
              className="w-full rounded border border-stone-200 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full btn-brand py-2 text-sm"
            >
              Отправить заявку
            </button>
          </form>
        )}

        {product.specs.length > 0 && (
          <div className="mt-10">
            <h2 className="text-sm font-medium uppercase tracking-wide">Характеристики</h2>
            <table className="mt-3 w-full text-sm">
              <tbody>
                {product.specs.map((spec) => (
                  <tr key={spec.id} className="border-b border-stone-100">
                    <td className="py-2 text-stone-500">{spec.key}</td>
                    <td className="py-2 text-right">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
