/* ─── Image Paths ─── */

export const IMAGES = {
  /** 16:9 banner — the suya spot front */
  banner: "/images/suya-banner.jpg",

  /** The real suya spot storefront */
  storefront: "/images/suya-spot-storefront.jpg",

  /** v2 Grid-cropped menu item images (418×418 each from the new 3×3 collage) */
  // Row 1
  zobo: "/images/v2-zobo-v2.jpg",
  gingerTea: "/images/v2-ginger-tea-v2.jpg",
  suyaManCombo: "/images/v2-suya-man-combo.jpg",
  // Row 2
  namaFeast: "/images/v2-nama-feast.jpg",
  liverSuya: "/images/v2-liver-suya-v2.jpg",
  assortedSuya: "/images/v2-assorted-suya-v2.jpg",
  // Row 3
  lemongrassTea: "/images/v2-lemongrass-tea-v2.jpg",
  doubleDelight: "/images/v2-double-delight.jpg",
  suyaOnGrill: "/images/v2-suya-on-grill.jpg",

  /** Person eating suya (cropped from grid 5 of the original 3×3) */
  suyaEating: "/images/suya-eating.png",

  /** Legacy images kept for fallback */
  market: "/images/market.jpg",
} as const;

/**
 * Returns the best-fit image for a specific menu item.
 * Uses the v2 3×3 grid crops for precise matching.
 */
export function getMenuItemImage(category: string, id: string): string {
  switch (id) {
    // Row 1: Zobo | Ginger tea | Suya man combo
    case "zobo":
      return IMAGES.zobo;
    case "ginger-tea":
      return IMAGES.gingerTea;
    case "hibiscus-ginger":
      return IMAGES.zobo;
    case "suyaman-combo":
      return IMAGES.suyaManCombo;

    // Row 2: Nama feast | Liver suya | Assorted suya
    case "nama-feast":
      return IMAGES.namaFeast;
    case "liver-suya":
      return IMAGES.liverSuya;
    case "assorted-suya":
      return IMAGES.assortedSuya;
    case "gizzard-suya":
      return IMAGES.namaFeast;

    // Row 3: Lemongrass tea | Double delight | Suya on the grill
    case "lemongrass-tea":
      return IMAGES.lemongrassTea;
    case "double-delight":
      return IMAGES.doubleDelight;
    case "beef-suya":
    case "chicken-suya":
      return IMAGES.suyaOnGrill;

    // Extras
    case "extra-meat-stick":
      return IMAGES.suyaOnGrill;
    case "extra-pepper":
    case "extra-onions":
      return IMAGES.namaFeast;

    default:
      // Fallback by category
      switch (category) {
        case "suya":
          return IMAGES.suyaOnGrill;
        case "local-tea":
          return IMAGES.zobo;
        case "combos":
          return IMAGES.suyaManCombo;
        case "extras":
          return IMAGES.namaFeast;
        default:
          return IMAGES.suyaOnGrill;
      }
  }
}
