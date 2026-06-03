"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/stores/cart";
import { formatPrice } from "@/lib/utils";
import { DELIVERY_OPTIONS, PAYMENT_OPTIONS } from "@/lib/constants";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, clear } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [delivery, setDelivery] = useState(DELIVERY_OPTIONS[0].id);
  const [payment, setPayment] = useState(PAYMENT_OPTIONS[0].id);

  const deliveryOption = DELIVERY_OPTIONS.find((d) => d.id === delivery)!;
  const orderTotal = total() + deliveryOption.cost;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p>Корзина пуста</p>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName: form.get("name"),
        customerEmail: form.get("email"),
        customerPhone: form.get("phone"),
        address: form.get("address"),
        city: form.get("city"),
        region: form.get("region"),
        comment: form.get("comment"),
        deliveryType: delivery,
        deliveryCost: deliveryOption.cost,
        paymentMethod: payment,
        items: items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
          price: i.price,
        })),
        total: orderTotal,
      }),
    });
    setLoading(false);
    if (res.ok) {
      const data = await res.json();
      clear();
      router.push(`/checkout/success?order=${data.orderNumber}`);
    }
  }

  return (
    <div className="page-container min-w-0 max-w-2xl py-5 sm:py-8">
      <h1 className="text-2xl font-bold md:text-3xl">Оформление заказа</h1>
      <form onSubmit={onSubmit} className="mt-8 space-y-6">
        <fieldset className="space-y-3">
          <legend className="text-sm font-medium uppercase tracking-wide">Контакты</legend>
          {["name", "email", "phone"].map((field) => (
            <input
              key={field}
              name={field}
              required
              placeholder={
                field === "name" ? "Имя" : field === "email" ? "Email" : "Телефон"
              }
              type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
              className="w-full rounded border border-stone-200 px-3 py-2 text-sm"
            />
          ))}
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-sm font-medium uppercase tracking-wide">Адрес</legend>
          <input name="city" required placeholder="Город" className="w-full rounded border px-3 py-2 text-sm" />
          <input name="address" required placeholder="Адрес" className="w-full rounded border px-3 py-2 text-sm" />
          <input name="region" placeholder="Регион" className="w-full rounded border px-3 py-2 text-sm" />
          <textarea name="comment" placeholder="Комментарий" className="w-full rounded border px-3 py-2 text-sm" rows={2} />
        </fieldset>

        <fieldset>
          <legend className="text-sm font-medium uppercase tracking-wide">Доставка</legend>
          <div className="mt-3 space-y-2">
            {DELIVERY_OPTIONS.map((opt) => (
              <label key={opt.id} className="flex cursor-pointer items-center gap-3 rounded border p-3">
                <input
                  type="radio"
                  name="delivery"
                  value={opt.id}
                  checked={delivery === opt.id}
                  onChange={() => setDelivery(opt.id)}
                />
                <span className="flex-1 text-sm">
                  {opt.name} — {opt.days}
                </span>
                <span className="text-sm">{opt.cost ? formatPrice(opt.cost) : "Расчёт"}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-medium uppercase tracking-wide">Оплата</legend>
          <div className="mt-3 space-y-2">
            {PAYMENT_OPTIONS.map((opt) => (
              <label key={opt.id} className="flex cursor-pointer items-center gap-3 rounded border p-3">
                <input
                  type="radio"
                  name="payment"
                  value={opt.id}
                  checked={payment === opt.id}
                  onChange={() => setPayment(opt.id)}
                />
                <span className="text-sm">{opt.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="rounded-lg bg-stone-50 p-4 text-sm">
          <p>Товары: {formatPrice(total())}</p>
          <p>Доставка: {formatPrice(deliveryOption.cost)}</p>
          <p className="mt-2 text-lg font-medium">К оплате: {formatPrice(orderTotal)}</p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full btn-brand py-3 text-sm disabled:opacity-50"
        >
          {loading ? "Оформляем..." : "Подтвердить заказ"}
        </button>
      </form>
    </div>
  );
}
