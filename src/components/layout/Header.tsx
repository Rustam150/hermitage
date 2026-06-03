"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Menu,
  X,
  GitCompare,
} from "lucide-react";
import { TopBar } from "./TopBar";
import { MobileCallBar } from "./MobileCallBar";
import { SITE_NAME, MAIN_CATEGORIES, STORE } from "@/lib/constants";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { useCartStore } from "@/stores/cart";
import { useFavoritesStore } from "@/stores/favorites";
import { useCompareStore } from "@/stores/compare";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = useCartStore((s) => s.count());
  const favCount = useFavoritesStore((s) => s.ids.length);
  const compareCount = useCompareStore((s) => s.ids.length);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <TopBar />
      <MobileCallBar />

      <div className="border-b border-[var(--border)]">
        <div className="page-container py-2.5 sm:py-3">
          <div className="flex min-w-0 items-center gap-2 sm:gap-4">
            <button
              type="button"
              className="shrink-0 rounded-lg p-2 hover:bg-slate-100 lg:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Меню"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link href="/" className="min-w-0 shrink">
              <span className="block truncate text-lg font-bold tracking-tight text-[var(--accent)] sm:text-2xl">
                {SITE_NAME}
              </span>
            </Link>

            <form action="/search" method="get" className="hidden min-w-0 flex-1 md:block">
              <div className="relative mx-auto max-w-xl">
                <input
                  name="q"
                  type="search"
                  placeholder="Поиск по каталогу..."
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] py-2.5 pl-4 pr-11 text-sm focus:border-[var(--accent)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-200"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1/2 -translate-y-1/2 rounded-md bg-[var(--accent)] p-2 text-white hover:bg-[var(--accent-soft)]"
                  aria-label="Искать"
                >
                  <Search className="h-4 w-4" />
                </button>
              </div>
            </form>

            <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1">
              <Link
                href="/compare"
                className="relative hidden rounded-lg p-2 hover:bg-slate-100 sm:flex"
                aria-label="Сравнение"
              >
                <GitCompare className="h-5 w-5" />
                {compareCount > 0 && (
                  <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--brand)] text-[9px] font-bold text-white">
                    {compareCount}
                  </span>
                )}
              </Link>
              <Link
                href="/account/favorites"
                className="relative rounded-lg p-2 hover:bg-slate-100"
                aria-label="Избранное"
              >
                <Heart className="h-5 w-5" />
                {favCount > 0 && (
                  <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--brand)] text-[9px] font-bold text-white">
                    {favCount}
                  </span>
                )}
              </Link>
              <Link
                href="/account"
                className="hidden rounded-lg p-2 hover:bg-slate-100 md:flex"
                aria-label="Профиль"
              >
                <User className="h-5 w-5" />
              </Link>
              <Link
                href="/cart"
                className="relative flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-2.5 py-2 text-white hover:bg-[var(--brand-hover)] sm:px-3"
                aria-label="Корзина"
              >
                <ShoppingCart className="h-5 w-5 shrink-0" />
                <span className="hidden text-sm font-semibold sm:inline">Корзина</span>
                {cartCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-[var(--brand)]">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          <form action="/search" method="get" className="mt-2.5 md:hidden">
            <div className="relative">
              <input
                name="q"
                type="search"
                placeholder="Поиск..."
                className="w-full min-w-0 rounded-lg border border-[var(--border)] bg-[var(--background)] py-2 pl-3 pr-10 text-sm"
              />
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 rounded-md bg-[var(--accent)] p-1.5 text-white"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>

      <nav className="hidden border-b border-[var(--border)] lg:block">
        <div className="page-container flex items-center gap-0.5 overflow-x-auto scrollbar-hide">
          {Object.values(MAIN_CATEGORIES).map((cat) => (
            <Link
              key={cat.slug}
              href={`/${cat.slug}`}
              className="shrink-0 border-b-2 border-transparent px-3 py-3 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              {cat.name}
            </Link>
          ))}
          <Link
            href="/novinki"
            className="shrink-0 border-b-2 border-transparent px-3 py-3 text-sm font-semibold text-[var(--brand)]"
          >
            Новинки
          </Link>
          <Link
            href="/akcii"
            className="shrink-0 border-b-2 border-transparent px-3 py-3 text-sm font-semibold text-[var(--brand)]"
          >
            Акции
          </Link>
          <Link
            href="/about"
            className="ml-auto shrink-0 border-b-2 border-transparent px-3 py-3 text-sm text-[var(--muted)] hover:text-[var(--brand)]"
          >
            {STORE.city}
          </Link>
        </div>
      </nav>

      {menuOpen && (
        <nav className="border-b border-[var(--border)] bg-white px-4 py-3 lg:hidden">
          <div className="flex max-h-[70vh] flex-col gap-0.5 overflow-y-auto">
            {Object.values(MAIN_CATEGORIES).map((cat) => (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium hover:bg-slate-50"
                onClick={() => setMenuOpen(false)}
              >
                <CategoryIcon name={cat.iconKey} className="h-5 w-5" />
                {cat.name}
              </Link>
            ))}
            <Link
              href="/novinki"
              className="rounded-lg px-3 py-3 text-sm font-semibold text-[var(--brand)]"
              onClick={() => setMenuOpen(false)}
            >
              Новинки
            </Link>
            <Link
              href="/akcii"
              className="rounded-lg px-3 py-3 text-sm font-semibold text-[var(--brand)]"
              onClick={() => setMenuOpen(false)}
            >
              Акции
            </Link>
            <Link href="/about" className="rounded-lg px-3 py-3 text-sm" onClick={() => setMenuOpen(false)}>
              О магазине · {STORE.city}
            </Link>
            <Link href="/delivery" className="rounded-lg px-3 py-3 text-sm" onClick={() => setMenuOpen(false)}>
              Доставка
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
