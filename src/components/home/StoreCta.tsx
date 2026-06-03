import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { SITE_NAME, STORE } from "@/lib/constants";

export function StoreCta() {
  return (
    <section className="page-container min-w-0 pb-12 sm:pb-16 md:pb-20">
      <div className="relative overflow-hidden rounded-2xl bg-[var(--accent)]">
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80"
          alt="Интерьер салона"
          fill
          className="object-cover opacity-30"
          sizes="(max-width: 1280px) 100vw, 1280px"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent)] via-[var(--accent)]/95 to-transparent" />

        <div className="relative grid gap-6 p-6 sm:p-10 md:grid-cols-2 md:items-center md:gap-10">
          <div className="min-w-0 text-white">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              {STORE.region}
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Салон {SITE_NAME} в {STORE.city}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Приезжайте посмотреть мебель вживую. Консультация, подбор под заказ и
              оформление доставки — в одном месте.
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              <li className="flex gap-2 text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span className="break-words">{STORE.address}</span>
              </li>
              <li className="flex gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <a href={`tel:${STORE.phone.replace(/\s/g, "")}`} className="font-semibold hover:underline">
                  {STORE.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row md:flex-col lg:flex-row">
            <Link href="/about" className="btn-brand py-3 text-center text-sm">
              Контакты салона
            </Link>
            <a
              href={`tel:${STORE.phone.replace(/\s/g, "")}`}
              className="rounded-[10px] border border-white/30 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Позвонить
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
