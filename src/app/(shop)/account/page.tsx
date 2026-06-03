import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";

export default async function AccountPage() {
  const session = await auth();
  if (!session?.user) redirect("/account/login");

  const [user, orders] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.user.id } }),
    prisma.order.findMany({
      where: { userId: session.user.id },
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
  ]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl">Личный кабинет</h1>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <button type="submit" className="text-sm text-stone-500 underline">
            Выйти
          </button>
        </form>
      </div>

      <section className="mt-8 rounded-lg border p-6">
        <h2 className="text-sm font-medium uppercase tracking-wide">Мои данные</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between"><dt className="text-stone-500">Имя</dt><dd>{user?.name}</dd></div>
          <div className="flex justify-between"><dt className="text-stone-500">Email</dt><dd>{user?.email}</dd></div>
          <div className="flex justify-between"><dt className="text-stone-500">Телефон</dt><dd>{user?.phone ?? "—"}</dd></div>
        </dl>
      </section>

      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium uppercase tracking-wide">История заказов</h2>
          <Link href="/account/favorites" className="text-sm underline">
            Избранное →
          </Link>
        </div>
        {orders.length === 0 ? (
          <p className="mt-4 text-sm text-stone-500">Заказов пока нет</p>
        ) : (
          <ul className="mt-4 space-y-4">
            {orders.map((order) => (
              <li key={order.id} className="rounded-lg border p-4 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">{order.orderNumber}</span>
                  <span>{formatPrice(order.total)}</span>
                </div>
                <p className="mt-1 text-stone-500">
                  {new Date(order.createdAt).toLocaleDateString("ru-RU")} · {order.status}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {(session.user.role === "ADMIN" || session.user.role === "MANAGER") && (
        <Link
          href="/admin"
          className="mt-8 inline-block rounded-full bg-stone-900 px-6 py-2 text-sm text-white"
        >
          Админ-панель
        </Link>
      )}
    </div>
  );
}
