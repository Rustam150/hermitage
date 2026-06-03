import type { MainCategory, Country, StockStatus } from "@/generated/prisma/client";

export const SITE_NAME = "HERMITAGE DECOR";

export const STORE = {
  owner: "Залина",
  city: "Магас",
  region: "Республика Ингушетия",
  country: "Россия",
  address: "г. Магас, Республика Ингушетия",
  fullLocation: "Магас, Республика Ингушетия",
  phone: "+7 (873) 000-00-00",
  phoneDisplay: "8 (873) 000-00-00",
  email: "info@hermitage-decor.ru",
  workHours: "Пн–Сб: 10:00–19:00, Вс: 10:00–17:00",
  description:
    "Мебельный магазин в Республике Ингушетия. Мебель, посуда, текстиль и товары для дома с доставкой и самовывозом в Магасе.",
  heroTagline:
    "Мебель и товары для дома в Магасе. Каталог онлайн, салон для примерки — товары в наличии и под заказ с доставкой по Ингушетии.",
} as const;

export const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=1600&q=80",
    alt: "Современная гостиная",
    caption: "Гостиные и мягкая мебель",
  },
  {
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1600&q=80",
    alt: "Спальня",
    caption: "Спальни и текстиль",
  },
  {
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=80",
    alt: "Кухня и столовая",
    caption: "Кухня и столовая зона",
  },
] as const;

export const CATEGORY_IMAGES: Record<string, { image: string; alt: string }> = {
  mebel: {
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
    alt: "Мебель",
  },
  posuda: {
    image: "https://images.unsplash.com/photo-1603199506016-1adb63a0a4a0?w=600&q=80",
    alt: "Посуда",
  },
  aromaty: {
    image: "https://images.unsplash.com/photo-1602607754032-866d5b356c60?w=600&q=80",
    alt: "Ароматы",
  },
  tekstil: {
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
    alt: "Текстиль",
  },
};

export const ROOM_IMAGES: Record<string, string> = {
  spalnya: "https://images.unsplash.com/photo-1616594039964-4083457888e6?w=400&q=80",
  gostinaya: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&q=80",
  kuhnya: "https://images.unsplash.com/photo-1556911222-bff31c812dba?w=400&q=80",
  detskaya: "https://images.unsplash.com/photo-1558442074-3ed8b776bea8?w=400&q=80",
  prihozhaya: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&q=80",
};

export const MAIN_CATEGORIES: Record<
  string,
  {
    slug: string;
    name: string;
    type: MainCategory;
    iconKey: "sofa" | "utensils" | "flame" | "bed";
  }
> = {
  mebel: {
    slug: "mebel",
    name: "Мебель",
    type: "FURNITURE",
    iconKey: "sofa",
  },
  posuda: {
    slug: "posuda",
    name: "Посуда",
    type: "TABLEWARE",
    iconKey: "utensils",
  },
  aromaty: {
    slug: "aromaty",
    name: "Ароматы",
    type: "HOME_SCENTS",
    iconKey: "flame",
  },
  tekstil: {
    slug: "tekstil",
    name: "Текстиль",
    type: "TEXTILES",
    iconKey: "bed",
  },
};

export const FURNITURE_ROOMS = [
  { slug: "spalnya", name: "Спальня" },
  { slug: "gostinaya", name: "Гостиная" },
  { slug: "stolovaya", name: "Столовая" },
  { slug: "kuhnya", name: "Кухня" },
  { slug: "prihozhaya", name: "Прихожая" },
  { slug: "kabinet", name: "Кабинет" },
  { slug: "detskaya", name: "Детская" },
  { slug: "myagkaya-mebel", name: "Мягкая мебель" },
] as const;

export const FURNITURE_TYPES = [
  { slug: "krovati", name: "Кровати" },
  { slug: "shkafy", name: "Шкафы" },
  { slug: "vitriny", name: "Витрины" },
  { slug: "tumby", name: "Тумбы" },
  { slug: "zerkala", name: "Зеркала" },
  { slug: "stoly-stulya", name: "Столы / стулья" },
  { slug: "komody", name: "Комоды" },
] as const;

export const TABLEWARE_TYPES = [
  { slug: "vazy", name: "Вазы" },
  { slug: "stolovaya-posuda", name: "Столовая посуда" },
  { slug: "pribory", name: "Приборы" },
] as const;

export const SCENTS_TYPES = [
  { slug: "diffuzory", name: "Диффузоры" },
  { slug: "svechi", name: "Свечи" },
  { slug: "aromamasla", name: "Аромамасла" },
] as const;

export const TEXTILE_TYPES = [
  { slug: "postelnoe", name: "Постельное бельё" },
  { slug: "pokryvala", name: "Покрывала" },
  { slug: "pledy", name: "Пледы" },
  { slug: "podushki", name: "Подушки" },
] as const;

export const COUNTRIES: { value: Country; label: string }[] = [
  { value: "ITALY", label: "Италия" },
  { value: "TURKEY", label: "Турция" },
  { value: "CHINA", label: "Китай" },
  { value: "OTHER", label: "Другое" },
];

export const STOCK_LABELS: Record<StockStatus, string> = {
  IN_STOCK: "В наличии",
  ON_ORDER: "Под заказ",
};

export const COUNTRY_LABELS: Record<Country, string> = {
  ITALY: "Италия",
  TURKEY: "Турция",
  CHINA: "Китай",
  OTHER: "Другое",
};

export const DELIVERY_OPTIONS = [
  {
    id: "magas_pickup",
    name: "Самовывоз из магазина (Магас)",
    cost: 0,
    days: "В день заказа",
  },
  {
    id: "ingushetia",
    name: "Доставка по Ингушетии",
    cost: 800,
    days: "1–2 дня",
  },
  {
    id: "caucasus",
    name: "Доставка по Северному Кавказу",
    cost: 0,
    days: "3–7 дней",
  },
  {
    id: "russia",
    name: "Доставка по России (ТК)",
    cost: 0,
    days: "5–14 дней",
  },
];

export const PAYMENT_OPTIONS = [
  { id: "card", name: "Онлайн-оплата картой" },
  { id: "cash", name: "Оплата при получении" },
  { id: "store", name: "Оплата в магазине (Магас)" },
];

export const SERVICE_FEATURES = [
  {
    title: "Магазин в Магасе",
    text: "Самовывоз и консультация в салоне",
    iconKey: "mapPin" as const,
  },
  {
    title: "Доставка",
    text: "По Ингушетии и всей России",
    iconKey: "truck" as const,
  },
  {
    title: "Подбор интерьера",
    text: "Поможем с выбором мебели",
    iconKey: "layout" as const,
  },
  {
    title: "Удобная оплата",
    text: "Картой, наличными, в магазине",
    iconKey: "creditCard" as const,
  },
] as const;
