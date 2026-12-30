export const NAV_LINKS = [
  { label: "Product", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Calculator", href: "#calculator" },
  { label: "Founder", href: "#founder" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const SHOPS = [
  "Brew & Pearl",
  "Cha House",
  "Sugarlane Tea",
  "Leaf Society",
  "Taro & Co.",
  "Momo Tea Bar",
  "Golden Hour Tea",
  "Pearl District",
];

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  tag?: string;
  options?: string[];
  hasSugarOptions?: boolean;
  hasIceOptions?: boolean;
  hasToppings?: boolean;
  tone: string;
};

export const MENU_CATEGORIES = ["Tea", "Snacks"] as const;
export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export const MENU: Record<MenuCategory, MenuItem[]> = {
  Tea: [
    {
      id: "tea",
      name: "Tea",
      price: 0.8,
      options: ["cho-seint", "pone-mhan", "pot-seint"],
      tone: "bg-amber-100 text-amber-900",
    },
  ],
  Snacks: [
    { id: "ei-kyar-kway", name: "Ei Kyar Kway", price: 0.4, tone: "bg-orange-100 text-orange-900" },
    { id: "htat-ta-yar", name: "Htat Ta Yar", price: 0.6, tone: "bg-yellow-100 text-yellow-900" },
  ],
};

export const SUGAR_LEVELS = ["0%", "30%", "50%", "70%", "100%"] as const;
export const ICE_LEVELS = ["No ice", "Less ice", "Regular", "Extra"] as const;
export const TOPPINGS = [
  { id: "boba", name: "Boba pearls", price: 0.6 },
  { id: "crystal", name: "Crystal jelly", price: 0.5 },
  { id: "pudding", name: "Pudding", price: 0.5 },
  { id: "cheese-foam-top", name: "Cheese foam", price: 0.8 },
  { id: "aloe", name: "Aloe cubes", price: 0.5 },
] as const;

export const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });

export const FAQS = [
  {
    q: "What hardware do I need?",
    a: "The tablet or laptop you already own. KhaYin runs in the browser — nothing to lease.",
  },
  {
    q: "Any per-order fees?",
    a: "None. One flat price per outlet. KhaYin takes 0% of your sales.",
  },
  {
    q: "Can I keep my current menu and prices?",
    a: "Yes. Import it in minutes. Most shops ring their first order the same afternoon.",
  },
  {
    q: "I'm a single shop. Is KhaYin too big for me?",
    a: "No — it's built for you first. Counter is $19/month for one outlet.",
  },
  {
    q: "Who do I talk to when something breaks?",
    a: "Me. KhaYin is one person — I answer support myself.",
  },
];
