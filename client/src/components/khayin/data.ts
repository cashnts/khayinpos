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
    quote:
      "We ran the numbers on the POS the franchisor pushed on us: $118 a month before fees. KhaYin is $19. Same counter, same printer — I just stopped renting my own till.",
    name: "Mei-Lin Chen",
    role: "Owner, Sugarlane Tea — 2 outlets",
    initials: "MC",
  },
  {
    quote:
      "Sugar, ice, extra pearls — my staff tap it in two seconds during the lunch rush. The old system took five screens. KhaYin feels like it was designed at a counter, because it was.",
    name: "Daniel Okafor",
    role: "Manager, Pearl District",
    initials: "DO",
  },
  {
    quote:
      "Internet dropped on a Saturday. KhaYin kept selling and synced everything after. Then the founder himself drove over to check on us. Try getting that from a 400-seat POS company.",
    name: "Sofia Ramirez",
    role: "Owner, Momo Tea Bar",
    initials: "SR",
  },
];

export const FAQS = [
  {
    q: "What hardware do I need?",
    a: "KhaYin runs in the browser on the tablet or laptop you already own. If you want a dedicated counter screen, any standard Android or iPad tablet works — there is no proprietary terminal to lease, and your existing receipt printer almost certainly just works.",
  },
  {
    q: "What happens when the internet goes down?",
    a: "Nothing breaks. KhaYin keeps taking orders offline, stores them locally, and syncs automatically when you're back online. Rush-hour wifi is exactly when you need your POS most, so offline mode is built in from day one — not sold as an add-on.",
  },
  {
    q: "Are there really no per-order fees?",
    a: "Correct. One flat price per outlet covers unlimited orders, staff accounts, and updates. Card processing is handled by your payment provider at standard rates — KhaYin never takes a cut of your drinks.",
  },
  {
    q: "Can I keep my current menu and prices?",
    a: "Yes. Import your menu in minutes — drinks, sizes, sugar and ice levels, toppings, and combo pricing all carry over. Most teashops are ringing their first real order within an hour of signing up.",
  },
  {
    q: "I'm a single shop. Is KhaYin too big for me?",
    a: "It's built for you first. The $19 Counter plan is designed for one-outlet teashops and cafés. Multi-outlet tools exist when you grow, but you'll never pay for features a single counter can't use.",
  },
  {
    q: "Who do I talk to when something breaks?",
    a: "KhaYin was founded in 2026 by a solo founder who still answers support personally. Real humans, same-day replies, and — for early shops — the founder will literally visit your counter to set you up.",
  },
];
