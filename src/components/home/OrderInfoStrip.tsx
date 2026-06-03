import Link from "next/link";
import { Package, Clock, Truck, Store } from "lucide-react";
import { STORE } from "@/lib/constants";

const items = [
  {
    icon: Package,
    title: "В наличии",
    text: "Заберите сегодня из салона в Магасе или оформите доставку",
    href: "/mebel?stock=IN_STOCK",
  },
  {
    icon: Clock,
    title: "Под заказ",
    text: "Привезём под ваш интерьер — срок и стоимость уточняем при заказе",
    href: "/mebel?stock=ON_ORDER",
  },
  {
    icon: Truck,
    title: "Доставка",
    text: "Ингушетия, Северный Кавказ и отправка по России",
    href: "/delivery",
  },
  {
    icon: Store,
    title: "Салон",
    text: `${STORE.city} — примерка мебели вживую, ${STORE.workHours}`,
    href: "/about",
  },
];

export function OrderInfoStrip() {
  return (
    <section className="page-container min-w-0 py-10 sm:py-12">
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-[0_4px_40px_rgba(15,23,42,0.06)]">
        <div className="border-b border-[var(--border)] bg-slate-50 px-4 py-4 sm:px-6">
          <h2 className="text-lg font-bold sm:text-xl">Как покупать</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Часть позиций в шоуруме, остальное — под заказ с индивидуальным расчётом
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex gap-4 border-b border-[var(--border)] p-4 transition hover:bg-[var(--brand-light)]/40 sm:border-b-0 sm:border-r last:border-r-0 sm:p-5 lg:last:border-r-0"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-white transition group-hover:bg-[var(--brand)]">
                <item.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{item.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
