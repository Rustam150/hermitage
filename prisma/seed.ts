import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";
import bcrypt from "bcryptjs";
import { imageSetFor } from "../src/lib/product-images";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

function buildImages(
  name: string,
  productTypeSlug?: string,
  roomSlug?: string,
  categorySlug?: string
) {
  const urls = imageSetFor(productTypeSlug, roomSlug, categorySlug);
  return urls.map((url, i) => ({
    url,
    alt: name,
    sortOrder: i,
  }));
}

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.productSpec.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.brand.deleteMany();
  await prisma.factory.deleteMany();
  await prisma.user.deleteMany();

  const adminHash = await bcrypt.hash("admin123", 10);
  const managerHash = await bcrypt.hash("manager123", 10);

  await prisma.user.createMany({
    data: [
      {
        email: "admin@hermitage.ru",
        passwordHash: adminHash,
        name: "Администратор",
        role: "ADMIN",
      },
      {
        email: "manager@hermitage.ru",
        passwordHash: managerHash,
        name: "Менеджер",
        role: "MANAGER",
      },
    ],
  });

  const brands = await Promise.all(
    ["Baker", "Lalique", "Missoni Home", "Villeroy & Boch", "Natuzzi Home"].map(
      (name) =>
        prisma.brand.create({
          data: { name, slug: name.toLowerCase().replace(/\s+/g, "-") },
        })
    )
  );

  const factories = await Promise.all(
    [
      { name: "Natuzzi", country: "ITALY" as const },
      { name: "Bellona", country: "TURKEY" as const },
      { name: "Kuka Home", country: "CHINA" as const },
    ].map((f) =>
      prisma.factory.create({
        data: {
          name: f.name,
          slug: f.name.toLowerCase().replace(/\s+/g, "-"),
          country: f.country,
        },
      })
    )
  );

  const [mebel, posuda, aromaty, tekstil] = await Promise.all([
    prisma.category.create({
      data: {
        name: "Мебель",
        slug: "mebel",
        mainType: "FURNITURE",
        metaTitle: "Мебель — HERMITAGE DECOR",
        metaDesc: "Каталог мебели в Магасе",
      },
    }),
    prisma.category.create({
      data: { name: "Посуда", slug: "posuda", mainType: "TABLEWARE" },
    }),
    prisma.category.create({
      data: { name: "Ароматы", slug: "aromaty", mainType: "HOME_SCENTS" },
    }),
    prisma.category.create({
      data: { name: "Текстиль", slug: "tekstil", mainType: "TEXTILES" },
    }),
  ]);

  type SeedProduct = {
    name: string;
    slug: string;
    description: string;
    price: number;
    comparePrice?: number;
    country?: "ITALY" | "TURKEY" | "CHINA" | "OTHER";
    roomSlug?: string;
    productTypeSlug?: string;
    categoryId: string;
    categorySlug: string;
    brandId?: string;
    factoryId?: string;
    color?: string;
    material?: string;
    stockStatus?: "IN_STOCK" | "ON_ORDER";
    isNew?: boolean;
    isSale?: boolean;
    salePercent?: number;
    specs: { key: string; value: string }[];
  };

  const products: SeedProduct[] = [
    {
      name: "Кровать Italia King с изголовьем",
      slug: "krovat-italia-king",
      description:
        "Кровать с мягким изголовьем, обивка велюр. Итальянское качество сборки.",
      price: 189000,
      comparePrice: 210000,
      country: "ITALY",
      roomSlug: "spalnya",
      productTypeSlug: "krovati",
      categoryId: mebel.id,
      categorySlug: "mebel",
      brandId: brands[0].id,
      factoryId: factories[0].id,
      color: "Серый",
      material: "Массив, велюр",
      isNew: true,
      specs: [
        { key: "Размер", value: "180×200 см" },
        { key: "Высота", value: "120 см" },
      ],
    },
    {
      name: "Диван Bellona Comfort",
      slug: "divan-bellona-comfort",
      description: "Угловой диван для гостиной, раскладной механизм.",
      price: 125000,
      country: "TURKEY",
      roomSlug: "gostinaya",
      productTypeSlug: "myagkaya-mebel",
      categoryId: mebel.id,
      categorySlug: "mebel",
      factoryId: factories[1].id,
      color: "Бежевый",
      material: "Ткань",
      stockStatus: "ON_ORDER",
      isSale: true,
      salePercent: 15,
      specs: [{ key: "Ширина", value: "240 см" }],
    },
    {
      name: "Комод Kuka Modern",
      slug: "komod-kuka-modern",
      description: "Комод с фасадами soft-touch, направляющие полного выдвижения.",
      price: 67000,
      country: "CHINA",
      roomSlug: "spalnya",
      productTypeSlug: "komody",
      categoryId: mebel.id,
      categorySlug: "mebel",
      factoryId: factories[2].id,
      color: "Дуб",
      material: "ЛДСП, шпон",
      specs: [{ key: "Ширина", value: "140 см" }],
    },
    {
      name: "Шкаф-купе Premium 240",
      slug: "shkaf-kupe-premium-240",
      description: "Встроенный шкаф-купе с зеркальными дверями.",
      price: 156000,
      roomSlug: "prihozhaya",
      productTypeSlug: "shkafy",
      categoryId: mebel.id,
      categorySlug: "mebel",
      stockStatus: "ON_ORDER",
      specs: [
        { key: "Ширина", value: "240 см" },
        { key: "Высота", value: "240 см" },
      ],
    },
    {
      name: "Обеденный стол Oak Line",
      slug: "stol-oak-line",
      description: "Стол из массива дуба, раздвижной до 220 см.",
      price: 89000,
      roomSlug: "stolovaya",
      productTypeSlug: "stoly-stulya",
      categoryId: mebel.id,
      categorySlug: "mebel",
      color: "Натуральный дуб",
      material: "Массив",
      isNew: true,
      specs: [{ key: "Размер", value: "160–220 см" }],
    },
    {
      name: "Зеркало напольное Arc",
      slug: "zerkalo-napolnoe-arc",
      description: "Высокое напольное зеркало в тонкой раме.",
      price: 24000,
      roomSlug: "prihozhaya",
      productTypeSlug: "zerkala",
      categoryId: mebel.id,
      categorySlug: "mebel",
      color: "Чёрный",
      material: "МДФ, стекло",
      specs: [{ key: "Высота", value: "170 см" }],
    },
    {
      name: "Кухонный гарнитур Linea",
      slug: "kuhnya-garnitur-linea",
      description: "Модульная кухня, фасады матовые, столешница под заказ.",
      price: 245000,
      country: "ITALY",
      roomSlug: "kuhnya",
      productTypeSlug: "komody",
      categoryId: mebel.id,
      categorySlug: "mebel",
      stockStatus: "ON_ORDER",
      specs: [{ key: "Комплектация", value: "по проекту" }],
    },
    {
      name: "Кресло кабинетное Executive",
      slug: "kreslo-executive",
      description: "Эргономичное кресло с подголовником и хромовой базой.",
      price: 45000,
      roomSlug: "kabinet",
      productTypeSlug: "stoly-stulya",
      categoryId: mebel.id,
      categorySlug: "mebel",
      color: "Коричневый",
      material: "Кожа PU",
      specs: [{ key: "Нагрузка", value: "до 120 кг" }],
    },
    {
      name: "Кровать-диван детская Cloud",
      slug: "krovat-detskaya-cloud",
      description: "Детская кровать с бортиками и ящиком для белья.",
      price: 52000,
      roomSlug: "detskaya",
      productTypeSlug: "krovati",
      categoryId: mebel.id,
      categorySlug: "mebel",
      isNew: true,
      specs: [{ key: "Размер", value: "90×200 см" }],
    },
    {
      name: "Витрина стеклянная Classic",
      slug: "vitrina-classic",
      description: "Витрина с подсветкой для гостиной или столовой.",
      price: 78000,
      roomSlug: "gostinaya",
      productTypeSlug: "vitriny",
      categoryId: mebel.id,
      categorySlug: "mebel",
      stockStatus: "ON_ORDER",
      specs: [{ key: "Ширина", value: "120 см" }],
    },
    {
      name: "Ваза Lalique Crystal",
      slug: "vaza-lalique-crystal",
      description: "Хрустальная ваза ручной работы.",
      price: 89000,
      country: "OTHER",
      productTypeSlug: "vazy",
      categoryId: posuda.id,
      categorySlug: "posuda",
      brandId: brands[1].id,
      color: "Прозрачный",
      material: "Хрусталь",
      isNew: true,
      specs: [{ key: "Высота", value: "35 см" }],
    },
    {
      name: "Сервиз столовый Porcelain 12 персон",
      slug: "serviz-porcelain-12",
      description: "Фарфоровый сервиз: тарелки, блюда, чашки.",
      price: 42000,
      productTypeSlug: "stolovaya-posuda",
      categoryId: posuda.id,
      categorySlug: "posuda",
      brandId: brands[3].id,
      isSale: true,
      salePercent: 10,
      specs: [{ key: "Персон", value: "12" }],
    },
    {
      name: "Набор столовых приборов Steel",
      slug: "pribory-steel-set",
      description: "Нержавеющая сталь, матовая полировка, 72 предмета.",
      price: 18500,
      productTypeSlug: "pribory",
      categoryId: posuda.id,
      categorySlug: "posuda",
      specs: [{ key: "Количество", value: "72 шт." }],
    },
    {
      name: "Диффузор Sandal & Vanilla",
      slug: "diffuzor-sandal-vanilla",
      description: "Ароматический диффузор, ноты сандала и ванили.",
      price: 4500,
      productTypeSlug: "diffuzory",
      categoryId: aromaty.id,
      categorySlug: "aromaty",
      brandId: brands[2].id,
      color: "Янтарный",
      specs: [{ key: "Объём", value: "200 мл" }],
    },
    {
      name: "Свеча ароматическая Cashmere",
      slug: "svecha-cashmere",
      description: "Соевый воск, время горения до 45 часов.",
      price: 3200,
      productTypeSlug: "svechi",
      categoryId: aromaty.id,
      categorySlug: "aromaty",
      stockStatus: "ON_ORDER",
      specs: [{ key: "Вес", value: "220 г" }],
    },
    {
      name: "Аромамасло Lavender Spa",
      slug: "aromamaslo-lavender",
      description: "Эфирное масло лаванды для аромалампы.",
      price: 1800,
      productTypeSlug: "aromamasla",
      categoryId: aromaty.id,
      categorySlug: "aromaty",
      specs: [{ key: "Объём", value: "15 мл" }],
    },
    {
      name: "Комплект постельного белья Missoni",
      slug: "postelnoe-missoni",
      description: "Сатин, египетский хлопок, фирменный принт.",
      price: 32000,
      productTypeSlug: "postelnoe",
      categoryId: tekstil.id,
      categorySlug: "tekstil",
      brandId: brands[2].id,
      color: "Мультиколор",
      material: "Хлопок сатин",
      isSale: true,
      salePercent: 20,
      specs: [{ key: "Размер", value: "Евро" }],
    },
    {
      name: "Покрывало Wool Blend",
      slug: "pokryvalo-wool-blend",
      description: "Двустороннее покрывало, шерсть и хлопок.",
      price: 14800,
      productTypeSlug: "pokryvala",
      categoryId: tekstil.id,
      categorySlug: "tekstil",
      color: "Кремовый",
      material: "Шерсть, хлопок",
      specs: [{ key: "Размер", value: "220×240 см" }],
    },
    {
      name: "Плед кашемировый Soft",
      slug: "pled-kashemir-soft",
      description: "Лёгкий плед для дивана и спальни.",
      price: 8900,
      productTypeSlug: "pledy",
      categoryId: tekstil.id,
      categorySlug: "tekstil",
      isNew: true,
      specs: [{ key: "Размер", value: "140×200 см" }],
    },
    {
      name: "Подушка декоративная Velvet",
      slug: "podushka-velvet",
      description: "Декоративная подушка с съёмным чехлом.",
      price: 3500,
      productTypeSlug: "podushki",
      categoryId: tekstil.id,
      categorySlug: "tekstil",
      color: "Изумруд",
      material: "Велюр",
      specs: [{ key: "Размер", value: "50×50 см" }],
    },
  ];

  for (const p of products) {
    const { specs, categorySlug, ...data } = p;
    await prisma.product.create({
      data: {
        ...data,
        images: {
          create: buildImages(
            data.name,
            data.productTypeSlug,
            data.roomSlug,
            categorySlug
          ),
        },
        specs: { create: specs },
      },
    });
  }

  console.log(`Seed: ${products.length} товаров с живыми фото`);
  console.log("Admin: admin@hermitage.ru / admin123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
