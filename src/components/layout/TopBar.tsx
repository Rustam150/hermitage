import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { STORE } from "@/lib/constants";

export function TopBar() {
  return (
    <div className="hidden bg-[var(--accent)] text-white text-xs sm:block sm:text-sm">
      <div className="page-container flex flex-wrap items-center justify-between gap-2 py-2">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 opacity-80" />
            <span>
              {STORE.city}, {STORE.region}
            </span>
          </span>
          <span className="hidden items-center gap-1.5 md:flex">
            <Clock className="h-3.5 w-3.5 opacity-80" />
            {STORE.workHours}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={`tel:${STORE.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-1.5 font-semibold hover:text-slate-200"
          >
            <Phone className="h-3.5 w-3.5" />
            {STORE.phoneDisplay}
          </a>
          <Link href="/about" className="hidden hover:text-slate-200 lg:inline">
            О магазине
          </Link>
          <Link href="/delivery" className="hover:text-slate-200">
            Доставка
          </Link>
        </div>
      </div>
    </div>
  );
}
