import { STORE } from "@/lib/constants";

type Props = {
  productCount: number;
  inStockCount: number;
  onOrderCount: number;
};

export function TrustStats({ productCount, inStockCount, onOrderCount }: Props) {
  const stats = [
    { value: String(productCount), label: "позиций в каталоге" },
    { value: String(inStockCount), label: "в наличии сейчас" },
    { value: String(onOrderCount), label: "доступно под заказ" },
    { value: STORE.city, label: "салон в Ингушетии" },
  ];

  return (
    <section className="border-b border-[var(--border)] bg-white">
      <div className="page-container grid grid-cols-2 gap-px bg-[var(--border)] sm:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-center justify-center bg-white px-3 py-6 text-center sm:py-8"
          >
            <p className="text-xl font-bold tabular-nums text-[var(--accent)] sm:text-2xl">
              {s.value}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-[var(--muted)] sm:text-xs">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
