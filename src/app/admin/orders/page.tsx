import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-medium">Заказы</h1>
      <div className="mt-6 space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="rounded-lg border bg-white p-4 text-sm">
            <div className="flex flex-wrap justify-between gap-2">
              <span className="font-medium">{order.orderNumber}</span>
              <span>{formatPrice(order.total)}</span>
            </div>
            <p className="mt-1 text-stone-600">
              {order.customerName} · {order.customerPhone} · {order.customerEmail}
            </p>
            <p className="text-stone-500">
              {order.city}, {order.address} · {order.deliveryType} · {order.paymentMethod}
            </p>
            <p className="mt-1">
              Статус: <strong>{order.status}</strong> ·{" "}
              {new Date(order.createdAt).toLocaleString("ru-RU")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
