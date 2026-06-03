import Image from "next/image";
import Link from "next/link";
import { ROOM_IMAGES } from "@/lib/constants";

const ROOMS = [
  { slug: "spalnya", name: "Спальня" },
  { slug: "gostinaya", name: "Гостиная" },
  { slug: "kuhnya", name: "Кухня" },
  { slug: "detskaya", name: "Детская" },
  { slug: "prihozhaya", name: "Прихожая" },
];

export function RoomShowcase() {
  return (
    <section className="border-y border-[var(--border)] bg-white py-10 sm:py-12">
      <div className="page-container min-w-0">
        <h2 className="section-title">Мебель по комнатам</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Подберите коллекцию под задачу — в наличии и под заказ
        </p>

        <div className="carousel-snap -mx-4 mt-5 flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-hide sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5">
          {ROOMS.map((room) => (
            <Link
              key={room.slug}
              href={`/mebel/${room.slug}`}
              className="group relative h-36 w-[42vw] max-w-[180px] shrink-0 overflow-hidden rounded-xl sm:h-44 sm:w-auto sm:max-w-none"
            >
              <Image
                src={ROOM_IMAGES[room.slug]}
                alt={room.name}
                fill
                className="object-cover transition duration-500 group-hover:scale-110"
                sizes="180px"
              />
              <div className="absolute inset-0 bg-black/35 transition group-hover:bg-black/25" />
              <span className="absolute bottom-3 left-3 text-sm font-semibold text-white">
                {room.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
