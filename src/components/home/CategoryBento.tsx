import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MAIN_CATEGORIES, CATEGORY_IMAGES } from "@/lib/constants";

export function CategoryBento() {
  const cats = Object.values(MAIN_CATEGORIES);
  const [featured, ...rest] = cats;

  return (
    <section className="page-container min-w-0 py-10 sm:py-14">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--brand)]">
            Каталог
          </p>
          <h2 className="section-title mt-1">Выберите раздел</h2>
        </div>
        <Link
          href="/mebel"
          className="hidden items-center gap-1 text-sm font-semibold text-[var(--accent)] hover:text-[var(--brand)] sm:flex"
        >
          Весь каталог
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-6 grid min-w-0 grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4 lg:grid-rows-2">
        <Link
          href={`/${featured.slug}`}
          className="group relative col-span-2 row-span-2 min-h-[220px] overflow-hidden rounded-2xl sm:min-h-[320px] lg:min-h-0"
        >
          <Image
            src={CATEGORY_IMAGES[featured.slug].image}
            alt={CATEGORY_IMAGES[featured.slug].alt}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
            <p className="text-lg font-bold text-white sm:text-2xl">{featured.name}</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-white/80 sm:text-sm">
              Смотреть
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </p>
          </div>
        </Link>

        {rest.map((cat) => (
          <Link
            key={cat.slug}
            href={`/${cat.slug}`}
            className="group relative min-h-[140px] overflow-hidden rounded-xl sm:min-h-[160px]"
          >
            <Image
              src={CATEGORY_IMAGES[cat.slug].image}
              alt={CATEGORY_IMAGES[cat.slug].alt}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
            <p className="absolute bottom-3 left-3 right-3 text-sm font-bold text-white sm:text-base">
              {cat.name}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
