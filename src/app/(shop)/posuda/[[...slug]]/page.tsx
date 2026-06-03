import type { Metadata } from "next";
import { CatalogPage } from "@/components/catalog/CatalogPage";
import { SITE_NAME } from "@/lib/constants";

export const revalidate = 60;

type Props = {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<Record<string, string | undefined>>;
};

export const metadata: Metadata = {
  title: `Посуда | ${SITE_NAME}`,
  description: "Вазы, столовая посуда и приборы премиум-класса",
};

export default async function PosudaPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;
  return <CatalogPage mainSlug="posuda" pathSegments={slug} searchParams={sp} />;
}
