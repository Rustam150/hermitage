import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SITE_NAME, STORE } from "@/lib/constants";

export const metadata: Metadata = {
  title: `О магазине — ${STORE.city}, ${STORE.region}`,
  description: `Мебельный магазин ${SITE_NAME} в г. ${STORE.city}. ${STORE.description}`,
};

export default function AboutPage() {
  return (
    <div className="page-container min-w-0 py-5 sm:py-8">
      <nav className="mb-4 text-xs text-[var(--muted)] sm:text-sm">
        <Link href="/" className="hover:text-[var(--brand)]">
          Главная
        </Link>
        {" / "}
        <span>О магазине</span>
      </nav>

      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-sm">
        <div className="bg-[var(--accent)] px-5 py-8 text-white sm:px-8 sm:py-10">
          <h1 className="text-2xl font-bold sm:text-3xl">{SITE_NAME}</h1>
          <p className="mt-2 text-sm opacity-90 sm:text-base">
            Мебельный магазин · {STORE.city}, {STORE.region}
          </p>
        </div>

        <div className="space-y-8 p-5 sm:p-8 md:p-10">
          <section>
            <h2 className="text-lg font-bold">О магазине</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {STORE.description} Руководитель салона — {STORE.owner}.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold">Контакты</h2>
            <ul className="mt-4 space-y-3">
              <li className="flex gap-3 rounded-xl border border-[var(--border)] p-4">
                <MapPin className="h-5 w-5 shrink-0 text-[var(--brand)]" />
                <div className="min-w-0">
                  <p className="font-semibold text-sm">Адрес</p>
                  <p className="text-sm text-[var(--muted)] break-words">{STORE.address}</p>
                  <p className="text-sm text-[var(--muted)]">{STORE.region}</p>
                </div>
              </li>
              <li className="flex gap-3 rounded-xl border border-[var(--border)] p-4">
                <Phone className="h-5 w-5 shrink-0 text-[var(--brand)]" />
                <div>
                  <p className="font-semibold text-sm">Телефон</p>
                  <a
                    href={`tel:${STORE.phone.replace(/\s/g, "")}`}
                    className="text-sm text-[var(--brand)] hover:underline"
                  >
                    {STORE.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex gap-3 rounded-xl border border-[var(--border)] p-4">
                <Mail className="h-5 w-5 shrink-0 text-[var(--brand)]" />
                <div className="min-w-0">
                  <p className="font-semibold text-sm">Email</p>
                  <a
                    href={`mailto:${STORE.email}`}
                    className="text-sm text-[var(--brand)] break-all hover:underline"
                  >
                    {STORE.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-3 rounded-xl border border-[var(--border)] p-4">
                <Clock className="h-5 w-5 shrink-0 text-[var(--brand)]" />
                <div>
                  <p className="font-semibold text-sm">Режим работы</p>
                  <p className="text-sm text-[var(--muted)]">{STORE.workHours}</p>
                </div>
              </li>
            </ul>
          </section>

          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <Link href="/mebel" className="btn-brand px-6 py-3 text-center text-sm">
              Каталог
            </Link>
            <Link href="/delivery" className="btn-brand-outline px-6 py-3 text-center text-sm">
              Доставка
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
