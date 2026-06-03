import { CatalogGrid } from "@/components/catalog/CatalogGrid";
import { getProducts } from "@/lib/products";
import { SITE_NAME } from "@/lib/constants";

export const metadata = { title: `Акции | ${SITE_NAME}` };

export default async function AkciiPage() {
  const { items } = await getProducts({ isSale: true }, 1, 24);
  return (
    <div className="page-container min-w-0 py-5 sm:py-8">
      <h1 className="section-title">Акции и скидки</h1>
      <div className="mt-4 sm:mt-6">
        <CatalogGrid products={items} mainSlug="mebel" />
      </div>
    </div>
  );
}
