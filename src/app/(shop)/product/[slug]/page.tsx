import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductBySlug, getSimilarProducts } from "@/lib/products";
import { ProductDetail } from "@/components/product/ProductDetail";
import { ProductCard } from "@/components/catalog/ProductCard";
import { TrackRecentlyViewed } from "@/components/product/TrackRecentlyViewed";
import { RecentlyViewed } from "@/components/product/RecentlyViewed";
import { SITE_NAME, MAIN_CATEGORIES } from "@/lib/constants";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: SITE_NAME };
  return {
    title: product.metaTitle ?? `${product.name} | ${SITE_NAME}`,
    description: product.metaDesc ?? product.description.slice(0, 160),
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const similar = await getSimilarProducts(product.id, product.categoryId);
  const mainSlug =
    Object.entries(MAIN_CATEGORIES).find(
      ([, c]) => c.type === product.category.mainType
    )?.[0] ?? "mebel";

  return (
    <div className="page-container min-w-0 py-5 sm:py-8">
      <TrackRecentlyViewed productId={product.id} />

      <nav className="mb-4 flex flex-wrap gap-x-1 gap-y-0.5 text-xs text-[var(--muted)] sm:text-sm">
        <Link href="/" className="hover:text-[var(--brand)]">
          Главная
        </Link>
        <span>/</span>
        <Link href={`/${mainSlug}`} className="hover:text-[var(--brand)]">
          {MAIN_CATEGORIES[mainSlug]?.name}
        </Link>
        <span>/</span>
        <span className="line-clamp-1 text-[var(--foreground)]">{product.name}</span>
      </nav>

      <ProductDetail product={product} />

      {similar.length > 0 && (
        <section className="mt-10 border-t border-[var(--border)] pt-8 sm:mt-12 sm:pt-10">
          <h2 className="section-title">Похожие товары</h2>
          <div className="mt-4 grid grid-cols-2 gap-2 min-[400px]:gap-3 sm:grid-cols-4">
            {similar.map((p) => (
              <ProductCard key={p.id} product={p} mainSlug={mainSlug} />
            ))}
          </div>
        </section>
      )}

      <RecentlyViewed excludeId={product.id} />
    </div>
  );
}
