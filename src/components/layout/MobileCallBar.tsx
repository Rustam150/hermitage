import Link from "next/link";
import { Phone } from "lucide-react";
import { STORE } from "@/lib/constants";

export function MobileCallBar() {
  return (
    <div className="border-b border-[var(--border)] bg-[var(--brand-light)] md:hidden">
      <div className="page-container flex items-center justify-between gap-2 py-2">
        <p className="min-w-0 truncate text-xs text-[var(--muted)]">
          <span className="font-medium text-[var(--foreground)]">{STORE.city}</span>
          {" · "}
          {STORE.region}
        </p>
        <a
          href={`tel:${STORE.phone.replace(/\s/g, "")}`}
          className="flex shrink-0 items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white"
        >
          <Phone className="h-3.5 w-3.5" />
          Позвонить
        </a>
      </div>
    </div>
  );
}
