import { prisma } from "@/lib/prisma";

export default async function AdminBrandsPage() {
  const brands = await prisma.brand.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <h1 className="text-2xl font-medium">Бренды</h1>
      <ul className="mt-6 space-y-2 rounded-lg border bg-white p-4">
        {brands.map((b) => (
          <li key={b.id} className="flex justify-between text-sm">
            <span>{b.name}</span>
            <span className="text-stone-400">{b.slug}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-stone-500">
        Добавление брендов через API или расширение формы — в следующей итерации.
      </p>
    </div>
  );
}
