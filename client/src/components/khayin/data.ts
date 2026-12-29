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
  tone: string;
};

export const MENU_CATEGORIES = ["Milk Tea", "Fruit Tea", "Fresh & Brewed"] as const;
export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export const MENU: Record<MenuCategory, MenuItem[]> = {
  "Milk Tea": [
    { id: "classic-milk", name: "Classic Milk Tea", price: 4.9, tag: "Bestseller", tone: "bg-amber-100 text-amber-900" },
    { id: "brown-sugar", name: "Brown Sugar Boba", price: 5.9, tag: "Popular", tone: "bg-orange-100 text-orange-900" },
    { id: "taro", name: "Taro Milk Tea", price: 5.5, tone: "bg-violet-100 text-violet-900" },
    { id: "matcha-latte", name: "Matcha Latte", price: 6.2, tone: "bg-emerald-100 text-emerald-900" },
    { id: "thai-tea", name: "Thai Tea", price: 5.4, tone: "bg-orange-50 text-orange-800" },
    { id: "wintermelon", name: "Wintermelon Milk", price: 5.2, tone: "bg-teal-50 text-teal-900" },
  ],
  "Fruit Tea": [
    { id: "passion-fruit", name: "Passion Fruit Tea", price: 5.2, tag: "Refreshing", tone: "bg-yellow-100 text-yellow-900" },
    { id: "strawberry", name: "Strawberry Green Tea", price: 5.6, tone: "bg-rose-100 text-rose-900" },
    { id: "mango", name: "Mango Green Tea", price: 5.4, tone: "bg-amber-50 text-amber-800" },
    { id: "grape", name: "Grape Yakult", price: 5.8, tone: "bg-purple-100 text-purple-900" },
    { id: "lemon", name: "Fresh Lemon Tea", price: 4.6, tone: "bg-lime-100 text-lime-900" },
    { id: "peach", name: "Peach Oolong", price: 5.5, tone: "bg-orange-100 text-orange-900" },
  ],
  "Fresh & Brewed": [
    { id: "oolong", name: "Brewed Oolong", price: 3.8, tone: "bg-stone-200 text-stone-800" },
    { id: "jasmine", name: "Jasmine Green", price: 3.5, tone: "bg-green-100 text-green-900" },
    { id: "black-tea", name: "Classic Black Tea", price: 3.2, tone: "bg-amber-100 text-amber-900" },
    { id: "cheese-foam", name: "Cheese Foam Tea", price: 5.9, tag: "New", tone: "bg-yellow-50 text-yellow-800" },
    { id: "herbal", name: "Herbal Cooling Tea", price: 4.2, tone: "bg-emerald-50 text-emerald-900" },
    { id: "iced-americano-tea", name: "Tea Americano", price: 4.8, tone: "bg-stone-100 text-stone-800" },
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

export const TESTIMONIALS = [
  {
    quote: "Old POS: $118/month. KhaYin: $19. Same counter. I stopped renting my own till.",
    name: "Mei-Lin Chen",
    role: "Owner, Sugarlane Tea — 2 outlets",
    initials: "MC",
  },
  {
    quote: "Sugar, ice, pearls in two seconds. The old system took five screens.",
    name: "Daniel Okafor",
    role: "Manager, Pearl District",
    initials: "DO",
  },
  {
    quote: "The founder drove over to set us up himself. Try getting that elsewhere.",
    name: "Sofia Ramirez",
    role: "Owner, Momo Tea Bar",
    initials: "SR",
  },
];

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
