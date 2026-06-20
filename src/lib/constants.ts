/* ─── Brand Identity ─── */

export const BRAND = {
  name: "Smile Nama Lagos",
  tagline: "Suya & Local Tea",
  shortName: "Smile Nama",
  description:
    "Authentic Nigerian suya and local tea, grilled fresh daily. Bringing authentic flavours to every neighbourhood we serve.",
  phone: "+2348123848648",
  phoneDisplay: "0812 384 8648",
  email: "hello@smilenamalagos.com",
  instagram: "https://www.instagram.com/smile_nama_lagos",
  whatsapp: "https://wa.me/2348123848648",
  address: "Lagos, Nigeria",
  hours: [
    { day: "Mon–Thu", time: "4:00 PM – 10:00 PM" },
    { day: "Fri–Sat", time: "3:00 PM – 11:00 PM" },
    { day: "Sunday", time: "5:00 PM – 9:00 PM" },
  ],
  is247: true,
} as const;

/* ─── Social Proof ─── */

export const REVIEWS = [
  {
    name: "Chioma A.",
    text: "Best suya around! The meat is always fresh and perfectly spiced. Their ginger tea is the perfect pair.",
    rating: 5,
  },
  {
    name: "Tunde B.",
    text: "I've been ordering from Smile Nama for months. The consistency is unmatched. Customer for life!",
    rating: 5,
  },
  {
    name: "Amina K.",
    text: "The local tea alone is worth the visit. Authentic Nigerian flavours done right.",
    rating: 5,
  },
] as const;

export const STATS = [
  { value: "500+", label: "Happy Customers" },
  { value: "2+ yrs", label: "Grilling Daily" },
  { value: "100%", label: "Fresh Daily" },
  { value: "4.9 ★", label: "Customer Rating" },
] as const;

/* ─── Navigation ─── */

export type NavItem = {
  label: string;
  href: string;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Contact", href: "/contact" },
];

/* ─── Menu Data ─── */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  popular?: boolean;
  spiceLevel?: "mild" | "medium" | "hot" | "warri-fire";
}

export type MenuCategory = "suya" | "local-tea" | "combos" | "extras";

export const MENU_CATEGORIES: {
  id: MenuCategory;
  label: string;
  description: string;
  emoji: string;
}[] = [
  {
    id: "suya",
    label: "Suya",
    description: "Spiced, grilled skewered meat. The real deal.",
    emoji: "🥩",
  },
  {
    id: "local-tea",
    label: "Local Tea",
    description: "Traditional Nigerian herbal infusions served hot or chilled.",
    emoji: "🍵",
  },
  {
    id: "combos",
    label: "Combos",
    description: "Pair your suya with the perfect tea companion.",
    emoji: "🔥",
  },
  {
    id: "extras",
    label: "Extras",
    description: "Add-ons to go with your meal.",
    emoji: "🌶️",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // ─── Suya ───
  {
    id: "beef-suya",
    name: "Beef Suya",
    description:
      "Thinly sliced beef, marinated in our signature spice mix and grilled over open flame.",
    price: 1500,
    category: "suya",
    popular: true,
  },
  {
    id: "chicken-suya",
    name: "Chicken Suya",
    description:
      "Tender chicken thighs, spiced and grilled to smoky perfection.",
    price: 2000,
    category: "suya",
    popular: true,
  },
  {
    id: "gizzard-suya",
    name: "Gizzard Suya",
    description:
      "Succulent gizzards, expertly spiced and chargrilled. A fan favourite.",
    price: 2000,
    category: "suya",
  },
  {
    id: "assorted-suya",
    name: "Assorted Suya",
    description:
      "A mixed platter of beef, chicken, and gizzard suya. Perfect for sharing.",
    price: 5000,
    category: "suya",
    popular: true,
  },
  {
    id: "liver-suya",
    name: "Liver Suya",
    description:
      "Fresh liver, spiced and grilled. Rich, smoky, and unforgettable.",
    price: 1500,
    category: "suya",
  },

  // ─── Local Tea ───
  {
    id: "zobo",
    name: "Zobo",
    description:
      "Hibiscus tea brewed with ginger, cloves, and a hint of pineapple.",
    price: 500,
    category: "local-tea",
    popular: true,
  },
  {
    id: "ginger-tea",
    name: "Ginger Tea",
    description:
      "Freshly pounded ginger, lemon, and honey. Warming and soothing.",
    price: 500,
    category: "local-tea",
    popular: true,
  },
  {
    id: "lemongrass-tea",
    name: "Lemongrass Tea",
    description: "Light, citrusy, and refreshing. Served hot or iced.",
    price: 500,
    category: "local-tea",
  },
  {
    id: "hibiscus-ginger",
    name: "Hibiscus & Ginger",
    description: "A bold blend of zobo and ginger. Our signature fusion.",
    price: 700,
    category: "local-tea",
    popular: true,
  },

  // ─── Combos ───
  {
    id: "suyaman-combo",
    name: "Suya Man Combo",
    description: "2 sticks of beef suya + 1 Zobo drink.",
    price: 3000,
    category: "combos",
    popular: true,
  },
  {
    id: "double-delight",
    name: "Double Delight",
    description: "2 sticks chicken suya + 1 Ginger tea.",
    price: 4000,
    category: "combos",
  },
  {
    id: "nama-feast",
    name: "Nama Feast",
    description: "Assorted suya platter + 2 drinks of your choice.",
    price: 7000,
    category: "combos",
    popular: true,
  },

  // ─── Extras ───
  {
    id: "extra-pepper",
    name: "Extra Pepper Sauce",
    description: "Our signature spicy pepper sauce on the side.",
    price: 300,
    category: "extras",
  },
  {
    id: "extra-onions",
    name: "Extra Onions & Tomatoes",
    description: "Fresh sliced onions and tomatoes.",
    price: 200,
    category: "extras",
  },
  {
    id: "extra-meat-stick",
    name: "Extra Meat Stick",
    description: "Add an extra stick of your choice to any order.",
    price: 1000,
    category: "extras",
  },
] as const;

export function getMenuItemsByCategory(category: MenuCategory): MenuItem[] {
  return MENU_ITEMS.filter((item) => item.category === category);
}

export function getPopularItems(): MenuItem[] {
  return MENU_ITEMS.filter((item) => item.popular);
}
