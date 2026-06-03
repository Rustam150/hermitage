"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight, Package, Clock } from "lucide-react";
import { HERO_SLIDES, SITE_NAME, STORE } from "@/lib/constants";

type Props = {
  inStockCount: number;
  onOrderCount: number;
};

export function HeroSlider({ inStockCount, onOrderCount }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % HERO_SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 5500);
    return () => clearInterval(t);
  }, [paused, next]);

  const slide = HERO_SLIDES[index];

  return (
    <section
      className="relative min-h-[min(92vh,720px)] w-full overflow-hidden bg-[var(--accent)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {HERO_SLIDES.map((s, i) => (
        <div
          key={s.image}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={i !== index}
        >
          <Image
            src={s.image}
            alt={s.alt}
            fill
            className="object-cover"
            priority={i === 0}
            sizes="100vw"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/92 via-[#0f172a]/75 to-[#0f172a]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/80 via-transparent to-transparent" />

      <div className="relative z-10 flex min-h-[min(92vh,720px)] flex-col justify-end page-container pb-24 pt-28 sm:pb-28 sm:pt-32 md:justify-center md:pb-16">
        <div className="max-w-2xl animate-fade-up">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm sm:text-xs">
              {STORE.region}
            </span>
            <span className="hidden rounded-full bg-white/10 px-3 py-1 text-xs text-white/90 backdrop-blur-sm sm:inline">
              {slide.caption}
            </span>
          </div>

          <h1 className="hero-title mt-4 text-3xl font-semibold leading-[1.1] text-white sm:text-4xl md:text-5xl lg:text-[3.25rem]">
            {SITE_NAME}
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-200 sm:text-base">
            {STORE.heroTagline}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/mebel?stock=IN_STOCK"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[var(--accent)] shadow-lg transition hover:bg-slate-100 sm:text-sm"
            >
              <Package className="h-4 w-4 text-green-600" />
              В наличии
              <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] text-green-800">
                {inStockCount}
              </span>
            </Link>
            <Link
              href="/mebel?stock=ON_ORDER"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:text-sm"
            >
              <Clock className="h-4 w-4" />
              Под заказ
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px]">
                {onOrderCount}
              </span>
            </Link>
          </div>

          <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-3">
            <Link
              href="/mebel"
              className="btn-brand inline-flex items-center justify-center gap-2 px-7 py-3 text-sm shadow-xl shadow-black/20"
            >
              Смотреть каталог
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-[10px] border border-white/30 bg-white/5 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
            >
              Салон в {STORE.city}
            </Link>
          </div>
        </div>

        <p className="mt-6 text-xs text-slate-400 md:absolute md:bottom-8 md:right-8 md:mt-0 md:text-sm">
          {STORE.city} · примерка в салоне · доставка по Кавказу
        </p>
      </div>

      <div className="absolute bottom-20 left-0 right-0 z-20 flex justify-center gap-2 md:bottom-8 md:left-auto md:right-8">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-8 bg-white" : "w-1.5 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Слайд ${i + 1}`}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={prev}
        className="absolute left-2 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/10 p-2 text-white backdrop-blur-sm transition hover:bg-white/25 sm:left-4 md:flex"
        aria-label="Предыдущий слайд"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute right-2 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/10 p-2 text-white backdrop-blur-sm transition hover:bg-white/25 sm:right-4 md:flex"
        aria-label="Следующий слайд"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </section>
  );
}
