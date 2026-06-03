import type { Metadata } from "next";
import { CatalogPage } from "@/components/catalog/CatalogPage";
import { SITE_NAME } from "@/lib/constants";

export const revalidate = 60;

type Props = {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<Record<string, string | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const segment = slug?.[0];
  const titles: Record<string, string> = {
    spalnya: "Мебель для спальни",
    gostinaya: "Мебель для гостиной",
    kuhnya: "Мебель для кухни",
  };
  const title = segment ? titles[segment] ?? "Мебель" : "Мебель";
  return {
    title: `${title} | ${SITE_NAME}`,
    description: `Каталог мебели премиум-класса — ${SITE_NAME}`,
  };
}

export default async function MebelPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;
  return <CatalogPage mainSlug="mebel" pathSegments={slug} searchParams={sp} />;
}
