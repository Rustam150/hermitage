import { CatalogGrid } from "@/components/catalog/CatalogGrid";
import { getProducts } from "@/lib/products";
import { SITE_NAME } from "@/lib/constants";

export const metadata = { title: `Новинки | ${SITE_NAME}` };

export default async function NovinkiPage() {
  const { items } = await getProducts({ isNew: true }, 1, 24);
  return (
    <div className="page-container min-w-0 py-5 sm:py-8">
      <h1 className="section-title">Новинки</h1>
      <div className="mt-4 sm:mt-6">
        <CatalogGrid products={items} mainSlug="mebel" />
      </div>
    </div>
  );
}
