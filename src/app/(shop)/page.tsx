import Link from "next/link";
import { Tag } from "lucide-react";
import { HeroSlider } from "@/components/home/HeroSlider";
import { TrustStats } from "@/components/home/TrustStats";
import { CategoryBento } from "@/components/home/CategoryBento";
import { RoomShowcase } from "@/components/home/RoomShowcase";
import { OrderInfoStrip } from "@/components/home/OrderInfoStrip";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { StoreCta } from "@/components/home/StoreCta";
import { getHomeStats } from "@/lib/products";
import { STORE } from "@/lib/constants";

export const revalidate = 60;

export default async function HomePage() {
  const { productCount, inStockCount, onOrderCount, newProducts, saleProducts } =
    await getHomeStats();

  return (
    <>
      <div className="hidden sm:block">
        <div className="promo-strip">
          <div className="page-container flex items-center justify-between gap-3 py-2 text-xs sm:text-sm">
            <span>
              Салон в <strong>{STORE.city}</strong> · {STORE.region}
            </span>
            <Link
              href="/akcii"
              className="inline-flex items-center gap-1 font-semibold hover:underline"
            >
              <Tag className="h-3.5 w-3.5" />
              Акции
            </Link>
          </div>
        </div>
      </div>

      <HeroSlider inStockCount={inStockCount} onOrderCount={onOrderCount} />

      <TrustStats
        productCount={productCount}
        inStockCount={inStockCount}
        onOrderCount={onOrderCount}
      />

      <CategoryBento />

      <RoomShowcase />

      <OrderInfoStrip />

      {saleProducts.length > 0 && (
        <section className="page-container min-w-0 py-8 sm:py-10">
          <ProductCarousel title="Акции и скидки" href="/akcii" products={saleProducts} />
        </section>
      )}

      {newProducts.length > 0 && (
        <section className="bg-white py-8 sm:py-10">
          <div className="page-container min-w-0">
            <ProductCarousel title="Новинки" href="/novinki" products={newProducts} />
          </div>
        </section>
      )}

      <StoreCta />
    </>
  );
}
