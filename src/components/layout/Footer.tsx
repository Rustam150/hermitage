import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { SITE_NAME, STORE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--accent)] text-white">
      <div className="page-container grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:py-12">
        <div className="min-w-0 sm:col-span-2 lg:col-span-1">
          <p className="text-lg font-bold">{SITE_NAME}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            {STORE.description}
          </p>
          <p className="mt-3 text-xs text-slate-400">
            Владелица: {STORE.owner}
          </p>
        </div>

        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
            Каталог
          </p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li><Link href="/mebel" className="hover:text-white">Мебель</Link></li>
            <li><Link href="/posuda" className="hover:text-white">Посуда</Link></li>
            <li><Link href="/aromaty" className="hover:text-white">Ароматы</Link></li>
            <li><Link href="/tekstil" className="hover:text-white">Текстиль</Link></li>
          </ul>
        </div>

        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
            Покупателям
          </p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li><Link href="/delivery" className="hover:text-white">Доставка</Link></li>
            <li><Link href="/about" className="hover:text-white">О магазине</Link></li>
            <li><Link href="/account" className="hover:text-white">Личный кабинет</Link></li>
          </ul>
        </div>

        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
            {STORE.city}
          </p>
          <ul className="mt-3 space-y-3 text-sm text-slate-300">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span className="break-words">{STORE.address}</span>
            </li>
            <li className="flex gap-2">
              <Phone className="h-4 w-4 shrink-0" />
              <a href={`tel:${STORE.phone.replace(/\s/g, "")}`} className="hover:text-white">
                {STORE.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-2">
              <Mail className="h-4 w-4 shrink-0" />
              <a href={`mailto:${STORE.email}`} className="break-all hover:text-white">
                {STORE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-700 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {SITE_NAME} · {STORE.city}, {STORE.region}
      </div>
    </footer>
  );
}
