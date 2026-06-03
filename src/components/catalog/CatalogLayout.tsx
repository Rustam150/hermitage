"use client";

import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";

type Props = {
  filters: React.ReactNode;
  children: React.ReactNode;
  total: number;
};

export function CatalogLayout({ filters, children, total }: Props) {
  const [filtersOpen, setFiltersOpen] = useState(false);

  return (
    <div className="mt-6 min-w-0">
      <div className="mb-4 flex items-center justify-between gap-3 lg:hidden">
        <p className="text-sm text-[var(--muted)]">{total} товаров</p>
        <button
          type="button"
          onClick={() => setFiltersOpen(true)}
          className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium shadow-sm"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Фильтры
        </button>
      </div>

      <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,240px)_1fr] lg:gap-8">
        <aside className="hidden min-w-0 lg:block">{filters}</aside>

        {filtersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              className="absolute inset-0 bg-black/40"
              onClick={() => setFiltersOpen(false)}
              aria-label="Закрыть"
            />
            <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-2xl bg-white p-4 shadow-xl">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-bold">Фильтры</h2>
                <button
                  type="button"
                  onClick={() => setFiltersOpen(false)}
                  className="rounded-lg p-2 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {filters}
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="btn-brand mt-4 w-full py-3 text-sm"
              >
                Показать {total} товаров
              </button>
            </div>
          </div>
        )}

        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
