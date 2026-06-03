import type { Metadata } from "next";
import { CatalogPage } from "@/components/catalog/CatalogPage";
import { SITE_NAME } from "@/lib/constants";

export const revalidate = 60;

type Props = {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<Record<string, string | undefined>>;
};

export const metadata: Metadata = {
  title: `Ароматы для дома | ${SITE_NAME}`,
  description: "Диффузоры, свечи и аромамасла",
};

export default async function AromatyPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;
  return <CatalogPage mainSlug="aromaty" pathSegments={slug} searchParams={sp} />;
}
