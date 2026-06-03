import { CatalogGrid } from "@/components/catalog/CatalogGrid";
import { getProducts } from "@/lib/products";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const { items, total } = await getProducts({ search: q }, 1, 24);

  return (
    <div className="page-container min-w-0 py-5 sm:py-8">
      <h1 className="section-title break-words">
        {q ? `Результаты: «${q}»` : "Поиск"}
      </h1>
      <p className="mt-1 text-sm text-stone-500">{total} товаров</p>
      <div className="mt-8">
        <CatalogGrid products={items} mainSlug="mebel" />
      </div>
    </div>
  );
}
