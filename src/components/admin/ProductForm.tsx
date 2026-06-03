"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Category, Brand, Factory } from "@/generated/prisma/client";

type Props = {
  categories: Category[];
  brands: Brand[];
  factories: Factory[];
  productId?: string;
  defaultValues?: Record<string, unknown>;
};

export function ProductForm({ categories, brands, factories, productId, defaultValues }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const specsRaw = String(form.get("specs") ?? "");
    const specs = specsRaw
      .split("\n")
      .filter(Boolean)
      .map((line) => {
        const [key, ...rest] = line.split(":");
        return { key: key.trim(), value: rest.join(":").trim() };
      });

    const body = {
      name: form.get("name"),
      slug: form.get("slug"),
      description: form.get("description"),
      price: Number(form.get("price")),
      comparePrice: form.get("comparePrice") ? Number(form.get("comparePrice")) : null,
      color: form.get("color") || null,
      material: form.get("material") || null,
      country: form.get("country") || null,
      stockStatus: form.get("stockStatus"),
      categoryId: form.get("categoryId"),
      brandId: form.get("brandId") || null,
      factoryId: form.get("factoryId") || null,
      roomSlug: form.get("roomSlug") || null,
      productTypeSlug: form.get("productTypeSlug") || null,
      isNew: form.get("isNew") === "on",
      isSale: form.get("isSale") === "on",
      salePercent: form.get("salePercent") ? Number(form.get("salePercent")) : null,
      imageUrl: form.get("imageUrl"),
      specs,
    };

    const res = await fetch(
      productId ? `/api/admin/products/${productId}` : "/api/admin/products",
      {
        method: productId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }
    );

    setLoading(false);
    if (!res.ok) {
      setError("Ошибка сохранения");
      return;
    }
    router.push("/admin/products");
    router.refresh();
  }

  const dv = defaultValues ?? {};

  return (
    <form onSubmit={onSubmit} className="mt-6 max-w-xl space-y-4 rounded-lg border bg-white p-6">
      <input name="name" required placeholder="Название" defaultValue={dv.name as string} className="w-full rounded border px-3 py-2 text-sm" />
      <input name="slug" required placeholder="slug-tovara" defaultValue={dv.slug as string} className="w-full rounded border px-3 py-2 text-sm" />
      <textarea name="description" required rows={4} placeholder="Описание" defaultValue={dv.description as string} className="w-full rounded border px-3 py-2 text-sm" />
      <div className="grid grid-cols-2 gap-4">
        <input name="price" type="number" required placeholder="Цена" defaultValue={dv.price as number} className="rounded border px-3 py-2 text-sm" />
        <input name="comparePrice" type="number" placeholder="Старая цена" defaultValue={dv.comparePrice as number} className="rounded border px-3 py-2 text-sm" />
      </div>
      <select name="categoryId" required defaultValue={dv.categoryId as string} className="w-full rounded border px-3 py-2 text-sm">
        {categories.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
      <select name="brandId" defaultValue={(dv.brandId as string) ?? ""} className="w-full rounded border px-3 py-2 text-sm">
        <option value="">Без бренда</option>
        {brands.map((b) => (
          <option key={b.id} value={b.id}>{b.name}</option>
        ))}
      </select>
      <select name="factoryId" defaultValue={(dv.factoryId as string) ?? ""} className="w-full rounded border px-3 py-2 text-sm">
        <option value="">Без фабрики</option>
        {factories.map((f) => (
          <option key={f.id} value={f.id}>{f.name}</option>
        ))}
      </select>
      <select name="country" defaultValue={(dv.country as string) ?? ""} className="w-full rounded border px-3 py-2 text-sm">
        <option value="">Страна</option>
        <option value="ITALY">Италия</option>
        <option value="TURKEY">Турция</option>
        <option value="CHINA">Китай</option>
      </select>
      <select name="stockStatus" defaultValue={(dv.stockStatus as string) ?? "IN_STOCK"} className="w-full rounded border px-3 py-2 text-sm">
        <option value="IN_STOCK">В наличии</option>
        <option value="ON_ORDER">Под заказ</option>
      </select>
      <input name="color" placeholder="Цвет" defaultValue={dv.color as string} className="w-full rounded border px-3 py-2 text-sm" />
      <input name="material" placeholder="Материал" defaultValue={dv.material as string} className="w-full rounded border px-3 py-2 text-sm" />
      <input name="roomSlug" placeholder="slug комнаты (spalnya)" defaultValue={dv.roomSlug as string} className="w-full rounded border px-3 py-2 text-sm" />
      <input name="productTypeSlug" placeholder="slug типа (krovati)" defaultValue={dv.productTypeSlug as string} className="w-full rounded border px-3 py-2 text-sm" />
      <input name="imageUrl" placeholder="URL фото" defaultValue={dv.imageUrl as string} className="w-full rounded border px-3 py-2 text-sm" />
      <textarea name="specs" placeholder="Характеристики (ключ: значение)" rows={4} className="w-full rounded border px-3 py-2 text-sm" />
      <label className="flex items-center gap-2 text-sm">
        <input name="isNew" type="checkbox" defaultChecked={dv.isNew as boolean} /> Новинка
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input name="isSale" type="checkbox" defaultChecked={dv.isSale as boolean} /> Акция
      </label>
      <input name="salePercent" type="number" placeholder="% скидки" defaultValue={dv.salePercent as number} className="w-full rounded border px-3 py-2 text-sm" />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button type="submit" disabled={loading} className="rounded-full bg-stone-900 px-6 py-2 text-sm text-white disabled:opacity-50">
        {loading ? "Сохранение..." : "Сохранить"}
      </button>
    </form>
  );
}
