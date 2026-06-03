import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  const [products, orders, brands] = await Promise.all([
    prisma.product.count(),
    prisma.order.count({ where: { status: "NEW" } }),
    prisma.brand.count(),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-medium">Панель управления</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Товаров" value={products} href="/admin/products" />
        <StatCard label="Новых заказов" value={orders} href="/admin/orders" />
        <StatCard label="Брендов" value={brands} href="/admin/brands" />
      </div>
    </div>
  );
}

function StatCard({ label, value, href }: { label: string; value: number; href: string }) {
  return (
    <Link href={href} className="rounded-lg border bg-white p-6 hover:shadow-sm">
      <p className="text-3xl font-medium">{value}</p>
      <p className="mt-1 text-sm text-stone-500">{label}</p>
    </Link>
  );
}
