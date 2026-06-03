import type { Metadata } from "next";
import { CatalogPage } from "@/components/catalog/CatalogPage";
import { SITE_NAME } from "@/lib/constants";

export const revalidate = 60;

type Props = {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<Record<string, string | undefined>>;
};

export const metadata: Metadata = {
  title: `Текстиль | ${SITE_NAME}`,
  description: "Постельное бельё, покрывала, пледы и подушки",
};

export default async function TekstilPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;
  return <CatalogPage mainSlug="tekstil" pathSegments={slug} searchParams={sp} />;
}
