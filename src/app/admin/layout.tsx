import Link from "next/link";
import { auth } from "@/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <div className="min-h-screen bg-stone-100">
      <header className="border-b bg-white px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/admin" className="font-serif text-lg tracking-wide">
            HERMITAGE — Админ
          </Link>
          <span className="text-sm text-stone-500">
            {session?.user.email} ({session?.user.role})
          </span>
        </div>
      </header>
      <div className="mx-auto flex max-w-6xl gap-8 px-6 py-8">
        <nav className="hidden w-48 shrink-0 space-y-1 md:block">
          <AdminLink href="/admin">Дашборд</AdminLink>
          <AdminLink href="/admin/products">Товары</AdminLink>
          <AdminLink href="/admin/orders">Заказы</AdminLink>
          <AdminLink href="/admin/brands">Бренды</AdminLink>
          <AdminLink href="/admin/factories">Фабрики</AdminLink>
          {session?.user.role === "ADMIN" && (
            <AdminLink href="/admin/settings">Настройки</AdminLink>
          )}
          <AdminLink href="/">← На сайт</AdminLink>
        </nav>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}

function AdminLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="block rounded px-3 py-2 text-sm hover:bg-white">
      {children}
    </Link>
  );
}
