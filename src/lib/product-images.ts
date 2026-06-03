/** Unsplash URLs — живые фото для демо-каталога (w=800, q=80) */
export const DEMO_IMAGES = {
  bed: [
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
    "https://images.unsplash.com/photo-1616594039964-4083457888e6?w=800&q=80",
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
  ],
  sofa: [
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80",
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80",
  ],
  dresser: [
    "https://images.unsplash.com/photo-1594620302202-9ffad412da69?w=800&q=80",
    "https://images.unsplash.com/photo-1617098907768-60d38e93a67a?w=800&q=80",
  ],
  wardrobe: [
    "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=800&q=80",
    "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=800&q=80",
  ],
  dining: [
    "https://images.unsplash.com/photo-1617806118773-47e93c38af93?w=800&q=80",
    "https://images.unsplash.com/photo-1617806118773-47e93c38af93?w=800&q=80",
  ],
  kitchen: [
    "https://images.unsplash.com/photo-1556911222-bff31c812dba?w=800&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  ],
  vase: [
    "https://images.unsplash.com/photo-1578749556568-bc75743e3088?w=800&q=80",
    "https://images.unsplash.com/photo-1610701596007-3a61d357c8f2?w=800&q=80",
  ],
  tableware: [
    "https://images.unsplash.com/photo-1603199506016-1adb63a0a4a0?w=800&q=80",
    "https://images.unsplash.com/photo-1603199506016-1adb63a0a4a0?w=800&q=80",
  ],
  diffuser: [
    "https://images.unsplash.com/photo-1602607754032-866d5b356c60?w=800&q=80",
    "https://images.unsplash.com/photo-1603006905003-9c61dcb4be0d?w=800&q=80",
  ],
  candle: [
    "https://images.unsplash.com/photo-1602607754032-866d5b356c60?w=800&q=80",
    "https://images.unsplash.com/photo-1603006905003-9c61dcb4be0d?w=800&q=80",
  ],
  bedding: [
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    "https://images.unsplash.com/photo-1522771739844-6a9f6d5f08af?w=800&q=80",
  ],
  blanket: [
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=800&q=80",
  ],
  mirror: [
    "https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80",
    "https://images.unsplash.com/photo-1616137430819-545ac53bf434?w=800&q=80",
  ],
  office: [
    "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=80",
    "https://images.unsplash.com/photo-1598928507-1c6e9a58f1e6?w=800&q=80",
  ],
  kids: [
    "https://images.unsplash.com/photo-1558442074-3ed8b776bea8?w=800&q=80",
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
  ],
} as const;

export type ImageSetKey = keyof typeof DEMO_IMAGES;

export function imageSetFor(
  productTypeSlug?: string | null,
  roomSlug?: string | null,
  categorySlug?: string
): readonly string[] {
  if (productTypeSlug === "krovati") return DEMO_IMAGES.bed;
  if (productTypeSlug === "komody") return DEMO_IMAGES.dresser;
  if (productTypeSlug === "shkafy") return DEMO_IMAGES.wardrobe;
  if (productTypeSlug === "zerkala") return DEMO_IMAGES.mirror;
  if (productTypeSlug === "stoly-stulya" || roomSlug === "stolovaya")
    return DEMO_IMAGES.dining;
  if (roomSlug === "kuhnya") return DEMO_IMAGES.kitchen;
  if (roomSlug === "detskaya") return DEMO_IMAGES.kids;
  if (roomSlug === "kabinet") return DEMO_IMAGES.office;
  if (productTypeSlug === "myagkaya-mebel" || roomSlug === "gostinaya")
    return DEMO_IMAGES.sofa;
  if (productTypeSlug === "vazy") return DEMO_IMAGES.vase;
  if (productTypeSlug === "stolovaya-posuda" || productTypeSlug === "pribory")
    return DEMO_IMAGES.tableware;
  if (productTypeSlug === "diffuzory" || productTypeSlug === "aromamasla")
    return DEMO_IMAGES.diffuser;
  if (productTypeSlug === "svechi") return DEMO_IMAGES.candle;
  if (productTypeSlug === "postelnoe") return DEMO_IMAGES.bedding;
  if (productTypeSlug === "pokryvala" || productTypeSlug === "pledy")
    return DEMO_IMAGES.blanket;
  if (categorySlug === "posuda") return DEMO_IMAGES.tableware;
  if (categorySlug === "aromaty") return DEMO_IMAGES.diffuser;
  if (categorySlug === "tekstil") return DEMO_IMAGES.bedding;
  return DEMO_IMAGES.sofa;
}
