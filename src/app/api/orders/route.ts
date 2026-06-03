import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const session = await auth();

    const orderNumber = `HD-${Date.now().toString(36).toUpperCase()}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: session?.user?.id,
        customerName: body.customerName,
        customerEmail: body.customerEmail,
        customerPhone: body.customerPhone,
        address: body.address,
        city: body.city,
        region: body.region ?? null,
        comment: body.comment ?? null,
        deliveryType: body.deliveryType,
        deliveryCost: body.deliveryCost ?? 0,
        paymentMethod: body.paymentMethod,
        total: body.total,
        items: {
          create: body.items.map(
            (item: { productId: string; quantity: number; price: number }) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.price,
            })
          ),
        },
      },
    });

    return NextResponse.json({ orderNumber: order.orderNumber });
  } catch {
    return NextResponse.json({ error: "Ошибка создания заказа" }, { status: 500 });
  }
}
