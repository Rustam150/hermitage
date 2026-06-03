import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { STOCK_LABELS } from "@/lib/constants";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: { brand: true, category: true, images: { take: 1 } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-medium">Товары</h1>
        <Link
          href="/admin/products/new"
          className="rounded-full bg-stone-900 px-4 py-2 text-sm text-white"
        >
          + Добавить
        </Link>
      </div>
      <div className="mt-6 overflow-x-auto rounded-lg border bg-white">
        <table className="w-full text-sm">
          <thead className="border-b bg-stone-50 text-left">
            <tr>
              <th className="p-3">Название</th>
              <th className="p-3">Категория</th>
              <th className="p-3">Цена</th>
              <th className="p-3">Наличие</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b">
                <td className="p-3">{p.name}</td>
                <td className="p-3">{p.category.name}</td>
                <td className="p-3">{formatPrice(p.price)}</td>
                <td className="p-3">{STOCK_LABELS[p.stockStatus]}</td>
                <td className="p-3">
                  <Link href={`/admin/products/${p.id}`} className="text-amber-800 hover:underline">
                    Изменить
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
