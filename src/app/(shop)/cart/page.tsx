"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/stores/cart";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, updateQuantity, removeItem, total, clear } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Корзина пуста</h1>
        <Link href="/mebel" className="mt-6 inline-block text-sm underline">
          Перейти в каталог
        </Link>
      </div>
    );
  }

  return (
      <div className="page-container min-w-0 py-5 sm:py-8">
      <h1 className="text-2xl font-bold md:text-3xl">Корзина</h1>
      <ul className="mt-8 divide-y divide-stone-200">
        {items.map((item) => (
          <li key={item.productId} className="flex gap-4 py-6">
            <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded bg-stone-100">
              <Image src={item.image} alt={item.name} fill className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col">
              <Link href={`/product/${item.slug}`} className="font-medium hover:underline">
                {item.name}
              </Link>
              <p className="mt-1">{formatPrice(item.price)}</p>
              <div className="mt-auto flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                  className="h-8 w-8 rounded border text-sm"
                >
                  −
                </button>
                <span className="text-sm">{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                  className="h-8 w-8 rounded border text-sm"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(item.productId)}
                  className="ml-auto text-sm text-stone-500 hover:text-red-600"
                >
                  Удалить
                </button>
              </div>
            </div>
            <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-col items-end gap-4 border-t border-stone-200 pt-6">
        <p className="text-xl font-medium">Итого: {formatPrice(total())}</p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={clear}
            className="text-sm text-stone-500 underline"
          >
            Очистить
          </button>
          <Link
            href="/checkout"
            className="btn-brand px-8 py-3 text-sm"
          >
            Оформить заказ
          </Link>
        </div>
      </div>
    </div>
  );
}
