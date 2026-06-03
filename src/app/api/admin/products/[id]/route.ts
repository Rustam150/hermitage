import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session || (session.user.role !== "ADMIN" && session.user.role !== "MANAGER")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  const body = await request.json();

  await prisma.productSpec.deleteMany({ where: { productId: id } });

  const product = await prisma.product.update({
    where: { id },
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
      specs: body.specs?.length ? { create: body.specs } : undefined,
    },
  });

  if (body.imageUrl) {
    await prisma.productImage.deleteMany({ where: { productId: id } });
    await prisma.productImage.create({
      data: { productId: id, url: body.imageUrl, alt: body.name, sortOrder: 0 },
    });
  }

  return NextResponse.json(product);
}
