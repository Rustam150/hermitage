import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { SITE_NAME, STORE, DELIVERY_OPTIONS } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Доставка и оплата | ${STORE.city}`,
  description: `Доставка мебели по ${STORE.region} и России. Самовывоз в ${STORE.city}.`,
};

export default function DeliveryPage() {
  return (
    <div className="page-container min-w-0 py-5 sm:py-8">
      <nav className="mb-4 text-xs text-[var(--muted)] sm:text-sm">
        <Link href="/" className="hover:text-[var(--brand)]">
          Главная
        </Link>
        {" / "}
        <span>Доставка</span>
      </nav>

      <h1 className="text-2xl font-bold sm:text-3xl">Доставка и оплата</h1>
      <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
        Магазин <strong className="text-[var(--foreground)]">{SITE_NAME}</strong> в г.{" "}
        <strong>{STORE.city}</strong>, {STORE.region}.
      </p>

      <div className="mt-6 flex gap-3 rounded-xl border border-[var(--brand)]/30 bg-[var(--brand-light)] p-4 sm:p-5">
        <MapPin className="h-5 w-5 shrink-0 text-[var(--brand)]" />
        <div className="min-w-0">
          <p className="font-bold text-sm">Самовывоз — бесплатно</p>
          <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">
            {STORE.address}. {STORE.workHours}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {DELIVERY_OPTIONS.map((opt) => (
          <div
            key={opt.id}
            className="rounded-xl border border-[var(--border)] bg-white p-4 sm:p-5"
          >
            <h2 className="font-bold text-sm sm:text-base">{opt.name}</h2>
            <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">Срок: {opt.days}</p>
            <p className="mt-1 text-xs font-semibold text-[var(--brand)] sm:text-sm">
              {opt.cost > 0 ? formatPrice(opt.cost) : "Стоимость по запросу"}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-8 rounded-xl border border-[var(--border)] bg-white p-5 sm:p-6">
        <h2 className="font-bold">Способы оплаты</h2>
        <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-[var(--muted)]">
          <li>В магазине ({STORE.city}) — наличными или картой</li>
          <li>Онлайн при оформлении заказа</li>
          <li>При получении — по согласованию</li>
        </ul>
      </section>
    </div>
  );
}
