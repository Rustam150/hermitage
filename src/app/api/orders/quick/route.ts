import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const { productId, name, phone } = await request.json();
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      return NextResponse.json({ error: "Товар не найден" }, { status: 404 });
    }

    const orderNumber = `Q-${Date.now().toString(36).toUpperCase()}`;
    await prisma.order.create({
      data: {
        orderNumber,
        customerName: String(name),
        customerEmail: "quick@hermitage.local",
        customerPhone: String(phone),
        address: "Быстрый заказ",
        city: "—",
        deliveryType: "callback",
        paymentMethod: "pending",
        total: product.price,
        comment: `Быстрый заказ: ${product.name}`,
        items: {
          create: [{ productId, quantity: 1, price: product.price }],
        },
      },
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Ошибка" }, { status: 500 });
  }
}
