/** Обновить фото товаров без удаления заказов */
import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";
import { imageSetFor } from "../src/lib/product-images";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  const products = await prisma.product.findMany({
    include: { category: true },
  });

  for (const p of products) {
    const urls = imageSetFor(
      p.productTypeSlug,
      p.roomSlug,
      p.category.slug
    );
    await prisma.productImage.deleteMany({ where: { productId: p.id } });
    await prisma.productImage.createMany({
      data: urls.map((url, i) => ({
        productId: p.id,
        url,
        alt: p.name,
        sortOrder: i,
      })),
    });
  }

  console.log(`Обновлено фото: ${products.length} товаров`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
