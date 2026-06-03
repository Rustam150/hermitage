import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

async function checkAuth() {
  const session = await auth();
  if (!session || (session.user.role !== "ADMIN" && session.user.role !== "MANAGER")) {
    return null;
  }
  return session;
}

export async function POST(request: Request) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const product = await prisma.product.create({
    data: {
      name: body.name,
      slug: body.slug,
      description: body.description,
      price: body.price,
      comparePrice: body.comparePrice,
      color: body.color,
      material: body.material,
      country: body.country,
      stockStatus: body.stockStatus,
      categoryId: body.categoryId,
      brandId: body.brandId,
      factoryId: body.factoryId,
      roomSlug: body.roomSlug,
      productTypeSlug: body.productTypeSlug,
      isNew: body.isNew,
      isSale: body.isSale,
      salePercent: body.salePercent,
      images: body.imageUrl
        ? { create: [{ url: body.imageUrl, alt: body.name, sortOrder: 0 }] }
        : undefined,
      specs: body.specs?.length
        ? { create: body.specs }
        : undefined,
    },
  });

  return NextResponse.json(product);
}
