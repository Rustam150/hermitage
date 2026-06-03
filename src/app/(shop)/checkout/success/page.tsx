import Link from "next/link";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 className="font-serif text-3xl">Спасибо за заказ!</h1>
      {order && (
        <p className="mt-4 text-stone-600">
          Номер заказа: <strong>{order}</strong>
        </p>
      )}
      <p className="mt-2 text-sm text-stone-500">
        Мы свяжемся с вами для подтверждения.
      </p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-stone-900 px-8 py-3 text-sm text-white">
        На главную
      </Link>
    </div>
  );
}
