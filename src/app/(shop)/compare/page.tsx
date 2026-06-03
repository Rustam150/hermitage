"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCompareStore } from "@/stores/compare";
import { formatPrice } from "@/lib/utils";
import { STOCK_LABELS } from "@/lib/constants";

type CompareProduct = {
  id: string;
  slug: string;
  name: string;
  price: number;
  color: string | null;
  material: string | null;
  stockStatus: "IN_STOCK" | "ON_ORDER";
  images: { url: string }[];
  brand: { name: string } | null;
};

export default function ComparePage() {
  const { ids, remove, clear } = useCompareStore();
  const [products, setProducts] = useState<CompareProduct[]>([]);

  useEffect(() => {
    if (ids.length === 0) {
      setProducts([]);
      return;
    }
    fetch(`/api/products/compare?ids=${ids.join(",")}`)
      .then((r) => r.json())
      .then(setProducts);
  }, [ids]);

  if (ids.length === 0) {
    return (
      <div className="page-container py-12 text-center sm:py-16">
        <h1 className="text-2xl font-bold">Сравнение товаров</h1>
        <p className="mt-4 text-sm text-[var(--muted)]">Добавьте до 4 товаров для сравнения</p>
      </div>
    );
  }

  return (
    <div className="page-container min-w-0 py-5 sm:py-8">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-xl font-bold sm:text-2xl">Сравнение</h1>
        <button type="button" onClick={clear} className="shrink-0 text-sm text-[var(--brand)] underline">
          Очистить
        </button>
      </div>
      <div className="mt-4 overflow-x-auto scrollbar-hide">
        <table className="w-full min-w-[520px] text-sm">
          <tbody>
            <tr className="border-b border-[var(--border)]">
              <td className="p-2 font-medium">Фото</td>
              {products.map((p) => (
                <td key={p.id} className="p-2 text-center">
                  <div className="relative mx-auto h-24 w-20 bg-slate-100 sm:h-32 sm:w-24">
                    <Image
                      src={p.images[0]?.url ?? "/placeholder-product.svg"}
                      alt=""
                      fill
                      className="object-cover"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(p.id)}
                    className="mt-1 text-xs text-[var(--brand)]"
                  >
                    Убрать
                  </button>
                </td>
              ))}
            </tr>
            <tr className="border-b border-[var(--border)]">
              <td className="p-2 font-medium">Название</td>
              {products.map((p) => (
                <td key={p.id} className="max-w-[140px] p-2">
                  <Link href={`/product/${p.slug}`} className="line-clamp-3 hover:text-[var(--brand)]">
                    {p.name}
                  </Link>
                </td>
              ))}
            </tr>
            <tr className="border-b border-[var(--border)]">
              <td className="p-2 font-medium">Цена</td>
              {products.map((p) => (
                <td key={p.id} className="p-2 font-semibold">
                  {formatPrice(p.price)}
                </td>
              ))}
            </tr>
            <tr className="border-b border-[var(--border)]">
              <td className="p-2 font-medium">Наличие</td>
              {products.map((p) => (
                <td key={p.id} className="p-2">
                  {STOCK_LABELS[p.stockStatus]}
                </td>
              ))}
            </tr>
            <tr className="border-b border-[var(--border)]">
              <td className="p-2 font-medium">Цвет</td>
              {products.map((p) => (
                <td key={p.id} className="p-2">
                  {p.color ?? "—"}
                </td>
              ))}
            </tr>
            <tr className="border-b border-[var(--border)]">
              <td className="p-2 font-medium">Материал</td>
              {products.map((p) => (
                <td key={p.id} className="p-2">
                  {p.material ?? "—"}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
