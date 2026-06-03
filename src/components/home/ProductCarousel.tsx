"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/catalog/ProductCard";
import type { CatalogProduct } from "@/types/product";

type Props = {
  title: string;
  href: string;
  products: CatalogProduct[];
  mainSlug?: string;
};

export function ProductCarousel({
  title,
  href,
  products,
  mainSlug = "mebel",
}: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scroll(dir: "left" | "right") {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.85;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  }

  if (products.length === 0) return null;

  return (
    <section className="min-w-0">
      <div className="flex items-end justify-between gap-3">
        <h2 className="section-title">{title}</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scroll("left")}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-white shadow-sm hover:bg-slate-50 sm:flex"
            aria-label="Назад"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-white shadow-sm hover:bg-slate-50 sm:flex"
            aria-label="Вперёд"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <a
            href={href}
            className="shrink-0 text-xs font-semibold text-[var(--brand)] hover:underline sm:text-sm"
          >
            Все
          </a>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="carousel-snap mt-4 flex gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-1 px-1"
      >
        {products.map((p) => (
          <div
            key={p.id}
            className="w-[calc(50%-6px)] shrink-0 min-[400px]:w-[calc(33.333%-8px)] sm:w-[calc(25%-9px)] lg:w-[calc(20%-10px)]"
          >
            <ProductCard product={p} mainSlug={mainSlug} />
          </div>
        ))}
      </div>
    </section>
  );
}
