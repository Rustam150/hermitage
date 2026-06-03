import { prisma } from "@/lib/prisma";
import { COUNTRY_LABELS } from "@/lib/constants";

export default async function AdminFactoriesPage() {
  const factories = await prisma.factory.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <h1 className="text-2xl font-medium">Фабрики</h1>
      <ul className="mt-6 space-y-2 rounded-lg border bg-white p-4">
        {factories.map((f) => (
          <li key={f.id} className="flex justify-between text-sm">
            <span>{f.name}</span>
            <span className="text-stone-400">
              {f.country ? COUNTRY_LABELS[f.country] : "—"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
