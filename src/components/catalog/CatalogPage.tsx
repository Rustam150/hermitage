import { Suspense } from "react";
import Link from "next/link";
import { CatalogFilters } from "./CatalogFilters";
import { CatalogGrid } from "./CatalogGrid";
import { CatalogLayout } from "./CatalogLayout";
import { getProducts, getFilterOptions } from "@/lib/products";
import {
  MAIN_CATEGORIES,
  FURNITURE_ROOMS,
  FURNITURE_TYPES,
  TABLEWARE_TYPES,
  SCENTS_TYPES,
  TEXTILE_TYPES,
} from "@/lib/constants";
import type { MainCategory, Country, StockStatus } from "@/generated/prisma/client";

type Props = {
  mainSlug: string;
  pathSegments?: string[];
  searchParams: Record<string, string | undefined>;
};

function getSubtypes(mainSlug: string) {
  switch (mainSlug) {
    case "mebel":
      return { rooms: FURNITURE_ROOMS, types: FURNITURE_TYPES };
    case "posuda":
      return { rooms: [], types: TABLEWARE_TYPES };
    case "aromaty":
      return { rooms: [], types: SCENTS_TYPES };
    case "tekstil":
      return { rooms: [], types: TEXTILE_TYPES };
    default:
      return { rooms: [], types: [] };
  }
}

export async function CatalogPage({ mainSlug, pathSegments = [], searchParams }: Props) {
  const cat = MAIN_CATEGORIES[mainSlug];
  if (!cat) return null;

  const { rooms, types } = getSubtypes(mainSlug);
  const roomFromPath = pathSegments[0];
  const typeFromPath = pathSegments[1];

  const roomSlug = searchParams.room ?? roomFromPath;
  const productTypeSlug = searchParams.type ?? typeFromPath;

  const page = Number(searchParams.page) || 1;

  const filters = {
    mainCategory: cat.type as MainCategory,
    roomSlug: roomSlug || undefined,
    productTypeSlug: productTypeSlug || undefined,
    brandId: searchParams.brand,
    factoryId: searchParams.factory,
    country: searchParams.country as Country | undefined,
    color: searchParams.color,
    material: searchParams.material,
    stockStatus: searchParams.stock as StockStatus | undefined,
    minPrice: searchParams.minPrice ? Number(searchParams.minPrice) : undefined,
    maxPrice: searchParams.maxPrice ? Number(searchParams.maxPrice) : undefined,
    isNew: searchParams.new === "1",
    isSale: searchParams.sale === "1",
    search: searchParams.q,
  };

  const [{ items, total, pages }, filterOptions] = await Promise.all([
    getProducts(filters, page),
    getFilterOptions(cat.type),
  ]);

  const roomName = rooms.find((r) => r.slug === roomSlug)?.name;
  const typeName = types.find((t) => t.slug === productTypeSlug)?.name;
  const title = [cat.name, roomName, typeName].filter(Boolean).join(" · ");

  const filtersPanel = (
    <CatalogFilters
      brands={filterOptions.brands}
      factories={filterOptions.factories}
      colors={filterOptions.colors}
      materials={filterOptions.materials}
      showRoomFilter={mainSlug === "mebel"}
      showTypeFilter={types.length > 0}
      rooms={rooms}
      types={types}
    />
  );

  return (
    <div className="page-container min-w-0 py-5 sm:py-8">
      <nav className="mb-3 flex flex-wrap gap-x-1 gap-y-0.5 text-xs text-[var(--muted)] sm:text-sm">
        <Link href="/" className="hover:text-[var(--brand)]">
          Главная
        </Link>
        <span>/</span>
        <Link href={`/${mainSlug}`} className="hover:text-[var(--brand)]">
          {cat.name}
        </Link>
        {roomSlug && (
          <>
            <span>/</span>
            <Link href={`/${mainSlug}/${roomSlug}`} className="hover:text-[var(--brand)]">
              {roomName}
            </Link>
          </>
        )}
        {productTypeSlug && (
          <>
            <span>/</span>
            <span className="text-[var(--foreground)]">{typeName}</span>
          </>
        )}
      </nav>

      <h1 className="text-xl font-bold sm:text-2xl md:text-3xl">{title}</h1>
      <p className="mt-1 hidden text-sm text-[var(--muted)] lg:block">{total} товаров</p>

      {mainSlug === "mebel" && !roomSlug && (
        <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-hide sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {rooms.map((r) => (
            <Link
              key={r.slug}
              href={`/${mainSlug}/${r.slug}`}
              className="shrink-0 rounded-full border border-[var(--border)] bg-white px-3 py-1.5 text-xs font-medium whitespace-nowrap hover:border-[var(--accent)] sm:text-sm"
            >
              {r.name}
            </Link>
          ))}
        </div>
      )}

      <CatalogLayout total={total} filters={<Suspense fallback={<div className="h-48 animate-pulse rounded-xl bg-slate-100" />}>{filtersPanel}</Suspense>}>
        <CatalogGrid products={items} mainSlug={mainSlug} />
        {pages > 1 && (
          <div className="mt-6 flex flex-wrap justify-center gap-1.5 sm:gap-2">
            {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={`?${new URLSearchParams({ ...searchParams, page: String(p) } as Record<string, string>).toString()}`}
                className={`min-w-[2.25rem] rounded-lg px-2.5 py-1.5 text-center text-sm ${
                  p === page
                    ? "bg-[var(--accent)] font-semibold text-white"
                    : "border border-[var(--border)] bg-white"
                }`}
              >
                {p}
              </Link>
            ))}
          </div>
        )}
      </CatalogLayout>
    </div>
  );
}
