"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useTransition } from "react";
import { COUNTRIES, STOCK_LABELS } from "@/lib/constants";
import type { StockStatus } from "@/generated/prisma/client";

type FilterBrand = { id: string; name: string; slug: string };
type FilterFactory = { id: string; name: string; slug: string };

type Props = {
  brands: FilterBrand[];
  factories: FilterFactory[];
  colors: string[];
  materials: string[];
  showRoomFilter?: boolean;
  showTypeFilter?: boolean;
  rooms?: readonly { slug: string; name: string }[];
  types?: readonly { slug: string; name: string }[];
};

export function CatalogFilters({
  brands,
  factories,
  colors,
  materials,
  showRoomFilter,
  showTypeFilter,
  rooms = [],
  types = [],
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const update = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set(key, value);
      else params.delete(key);
      params.delete("page");
      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
      });
    },
    [pathname, router, searchParams]
  );

  const get = (key: string) => searchParams.get(key) ?? "";

  return (
    <aside
      className={`space-y-6 rounded-xl border border-[#e0e0e0] bg-white p-4 shadow-sm ${isPending ? "opacity-60" : ""}`}
    >
      <div>
        <p className="mb-2 text-sm font-medium">Цена, ₽</p>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="от"
            defaultValue={get("minPrice")}
            onBlur={(e) => update("minPrice", e.target.value || null)}
            className="w-full rounded border border-stone-200 px-2 py-1 text-sm"
          />
          <input
            type="number"
            placeholder="до"
            defaultValue={get("maxPrice")}
            onBlur={(e) => update("maxPrice", e.target.value || null)}
            className="w-full rounded border border-stone-200 px-2 py-1 text-sm"
          />
        </div>
      </div>

      {showRoomFilter && rooms.length > 0 && (
        <FilterSelect
          label="Помещение"
          value={get("room")}
          options={rooms.map((r) => ({ value: r.slug, label: r.name }))}
          onChange={(v) => update("room", v)}
        />
      )}

      {showTypeFilter && types.length > 0 && (
        <FilterSelect
          label="Тип товара"
          value={get("type")}
          options={types.map((t) => ({ value: t.slug, label: t.name }))}
          onChange={(v) => update("type", v)}
        />
      )}

      <FilterSelect
        label="Бренд"
        value={get("brand")}
        options={brands.map((b) => ({ value: b.id, label: b.name }))}
        onChange={(v) => update("brand", v)}
      />

      <FilterSelect
        label="Фабрика"
        value={get("factory")}
        options={factories.map((f) => ({ value: f.id, label: f.name }))}
        onChange={(v) => update("factory", v)}
      />

      <FilterSelect
        label="Страна"
        value={get("country")}
        options={COUNTRIES.map((c) => ({ value: c.value, label: c.label }))}
        onChange={(v) => update("country", v)}
      />

      <FilterSelect
        label="Цвет"
        value={get("color")}
        options={colors.map((c) => ({ value: c, label: c }))}
        onChange={(v) => update("color", v)}
      />

      <FilterSelect
        label="Материал"
        value={get("material")}
        options={materials.map((m) => ({ value: m, label: m }))}
        onChange={(v) => update("material", v)}
      />

      <FilterSelect
        label="Наличие"
        value={get("stock")}
        options={(
          Object.entries(STOCK_LABELS) as [StockStatus, string][]
        ).map(([value, label]) => ({ value, label }))}
        onChange={(v) => update("stock", v)}
      />

      <button
        type="button"
        onClick={() => startTransition(() => router.push(pathname))}
        className="w-full text-sm text-stone-500 underline hover:text-stone-800"
      >
        Сбросить фильтры
      </button>
    </aside>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string | null) => void;
}) {
  if (options.length === 0) return null;
  return (
    <div>
      <p className="mb-2 text-sm font-medium">{label}</p>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value || null)}
        className="w-full rounded border border-stone-200 px-2 py-1.5 text-sm"
      >
        <option value="">Все</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
