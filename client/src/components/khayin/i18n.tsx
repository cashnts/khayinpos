import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "my";
export type Currency = "MMK" | "USD";

// Indicative mid-market rate (~2,100 MMK per US$1 in late Dec 2026, e.g. Wise/XE).
// Used only to display equivalent Ks prices — not an official or guaranteed rate.
export const USD_TO_MMK = 2100;

const MoneyCtx = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  t: (typeof DICT)["en"];
  money: (usd: number) => string;
  mmk: (usd: number) => string;
}>({} as never);

export function useLang() {
  return useContext(MoneyCtx);
}

export function fmtMMK(ks: number) {
  // Round to clean, counter-friendly Ks amounts (e.g. 39,900 -> 40,000 Ks).
  const rounded =
    ks >= 5000 ? Math.round(ks / 1000) * 1000 : ks >= 1000 ? Math.round(ks / 100) * 100 : Math.round(ks / 10) * 10;
  return `${rounded.toLocaleString("en-US")} Ks`;
}
export function fmtUSD(usd: number) {
  return `$${usd.toFixed(2)}`;
}

const DICT = {
  en: {
    nav: [
      { label: "Product", href: "#features" },
      { label: "How it works", href: "#how" },
      { label: "Calculator", href: "#calculator" },
      { label: "Founder", href: "#founder" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
    signIn: "Sign in",
    startFree: "Start free",
    appearance: "Appearance",
    heroTitle1: "POS for teashops.",
    heroTitle2: "Priced for teashops.",
    heroSub1: "Sugar, ice, toppings — built in.",
    heroSub2: "Plans from 40,000 Ks/month, per outlet.",
    heroCta1: "Start free for 30 days",
    heroCta2: "See pricing",
    posOnline: "Online",
    posOffline: "Offline",
    posShop: "Sugarlane Tea, Counter 1",
    posHint: "Tap a drink to customize",
    posDemoNote: "Live demo. Nothing is charged.",
    posCurrentOrder: "Current order",
    posEmpty: "No drinks yet — tap the menu to start.",
    posSubtotal: "Subtotal",
    posItem: "item",
    posItems: "items",
    posTax: "Tax (0%)",
    posTotal: "Total",
    posPaid: "Paid — order sent to kitchen",
    posNewOrder: "New order",
    posCharge: "Charge",
    posCancel: "Cancel",
    posSugar: "Sugar level",
    posIce: "Ice",
    posToppings: "Toppings",
    posAdd: "Add to order",
    posSugarWord: "Sugar",
    posQuickAdd: "Quick add",
    posDecrease: "Decrease quantity of",
    posIncrease: "Increase quantity of",
    posRemove: "Remove",
    posCustomize: "Customize",
    ppTitle1: "Priced for chains.",
    ppTitle2: "Paid by teashops.",
    ppBody: "Legacy POS runs 300,000–500,000 Ks/month before your first drink. KhaYin exists to end that.",
    ppF1t: "One flat price",
    ppF1b: "Unlimited orders. No cut of your sales.",
    ppF2t: "Your own tablet",
    ppF2b: "Runs in the browser. Nothing to lease.",
    ppF3t: "No lock-in",
    ppF3b: "Export your menu and data anytime.",
    ppCardTitle: "What a teashop actually pays",
    ppPerMonth: "/month · 1 outlet",
    ppRows: ["Legacy POS subscription", "Terminal lease", "Per-order platform fees", "“Premium support” add-on"],
    ppLegacyTotal: "Legacy POS total",
    ppMo: "/mo",
    ppKeep: "You keep ≈",
    ppKeepSuffix: "/month.",
    fbTitle1: "Built for the counter.",
    fbTitle2: "Nothing else.",
    fb1t: "Two-tap ordering",
    fb1b: "Sugar, ice, extra pearls — one tap deep.",
    fbChips: ["Sugar 30%", "Less ice", "+ Boba", "+ Cheese foam", "Large"],
    fbAdded: "Added in 1.8s",
    fb2t: "Stock alerts",
    fb2b: "Pearls, milk, leaves — warned before you run out.",
    fbStock: [
      { name: "Boba pearls", pct: 34, warn: true },
      { name: "Fresh milk", pct: 62, warn: false },
      { name: "Jasmine tea", pct: 81, warn: false },
    ],
    fbReorder: " — reorder",
    fb3t: "Reports in plain English",
    fb3b: "Best sellers by hour. No spreadsheet homework.",
    fbPeak: "Saturday peak · 2–4pm",
    fb4t: "Every outlet, one dashboard",
    fb4b: "Menus and reports synced across counters.",
    fb4link: "Multi-outlet pricing",
    fb5t: "Staff PINs, included",
    fb5b: "No per-seat fees. Ever.",
    fb5cta: "Try it free",
    wfTitle1: "Live by afternoon.",
    wfTitle2: "Selling by lunch.",
    wfTabs: [
      {
        id: "setup",
        label: "1 · Set up",
        title: "Your menu, live in minutes.",
        body: "Drinks, sizes, sugar, ice, toppings. Done once.",
        points: ["Import from your old POS", "Works on your own tablet"],
        rows: [
          { name: "Classic Milk Tea", meta: "Sugar · Ice · 6 toppings", price: 4.9 },
          { name: "Brown Sugar Boba", meta: "Sugar · Ice · 6 toppings", price: 5.9 },
          { name: "Passion Fruit Tea", meta: "Sugar · Ice · 6 toppings", price: 5.2 },
        ],
        foot: "Live on Counter 1",
      },
      {
        id: "sell",
        label: "2 · Sell",
        title: "Ringing orders before lunch.",
        body: "Drink, sugar, ice, toppings. Six seconds.",
        points: ["Pickup queue with numbers", "Staff learn it in one shift"],
        rows: [
          { no: "#1048", item: "Brown Sugar Boba · 50% · less ice", status: "Ready", tone: "bg-emerald-100 text-emerald-800" },
          { no: "#1049", item: "Taro Milk Tea · 30% · no ice · +pudding", status: "Making", tone: "bg-amber-100 text-amber-800" },
          { no: "#1050", item: "Mango Green Tea · 70% · regular ice", status: "Queued", tone: "bg-muted text-muted-foreground" },
        ],
        foot: "Avg. order: 6 seconds",
      },
      {
        id: "grow",
        label: "3 · Grow",
        title: "Know your shop.",
        body: "Best sellers, rush hours, low stock — at a glance.",
        points: ["Hourly sales reports", "Multi-outlet dashboard"],
        stats: [
          { label: "Today", valueUsd: 1284, delta: "+12%" },
          { label: "Avg. ticket", valueUsd: 8.4, delta: "+4%" },
          { label: "Orders", valueUsd: null, valueText: "153", delta: "+9%" },
        ],
      },
    ],
    calcTitle1: "Run your numbers.",
    calcTitle2: "Keep the difference.",
    calcOutlets: "Outlets",
    calcOrders: "Orders per outlet, per day",
    calcLegacy: "Legacy POS",
    calcKeepYear: "You keep, per year",
    calcBack: "Back into your shop. Every month.",
    calcCta: "Start free for 30 days",
    calcNote: "Estimate. Legacy = subscription + lease + per-order fees.",
    calcMo: "/mo",
    calcYr: "/yr",
    founderTitle1: "One founder.",
    founderTitle2: "One promise.",
    founderBody: [
      "In 2026 I shadowed 40 teashops. Every one was overpaying for POS — or had none at all.",
      "So I built KhaYin: fast modifiers, your own tablet, from 40,000 Ks/month.",
      "If KhaYin ever gets expensive, it stops being KhaYin.",
    ],
    founderName: "The founder, KhaYin",
    founderRole: "I still answer every support message.",
    promises: [
      { title: "One flat price", body: "No per-order fees. No surprise add-ons." },
      { title: "Built for teashops first", body: "Sugar, ice, and toppings at the centre — not an afterthought." },
      { title: "Talk to the founder", body: "KhaYin is one person. Support comes from me, not a queue." },
    ],
    pricingTitle1: "Flat price.",
    pricingTitle2: "No per-order fees.",
    pricingSub: "30 days free. Then plans from 40,000 Ks/month.",
    pricingMonthly: "Monthly",
    pricingYearly: "Yearly",
    pricingPerOutlet: "per outlet",
    pricingMo: "/mo",
    pricingYearlySuffix: ", yearly",
    pricingPlans: [
      {
        name: "Counter",
        tagline: "One shop. Everything essential.",
        monthly: 19,
        yearly: 15,
        features: ["Sugar, ice & topping modifiers", "Unlimited orders", "Staff PINs included", "Daily sales reports", "1 outlet · 2 registers"],
        cta: "Start free",
      },
      {
        name: "Counter +",
        tagline: "Busy shops. Rush-hour ready.",
        monthly: 29,
        yearly: 24,
        features: ["Everything in Counter", "Stock alerts", "Pickup queue", "Best-seller analytics", "Same-day support"],
        cta: "Start free",
      },
      {
        name: "Chain",
        tagline: "3+ outlets. One dashboard.",
        monthly: 15,
        yearly: 12,
        features: ["Everything in Counter +", "Menus synced across outlets", "Per-outlet reports", "Founder-led onboarding"],
        cta: "Talk to the founder",
      },
    ],
    pricingFoot: "KhaYin takes",
    pricingFootBold: "0%",
    pricingFootEnd: "of your sales.",
    pricingRateNote: "Ks prices are shown converted at about 2,100 Ks per US$1, for illustration.",
    faqTitle1: "Straight answers.",
    faqTitle2: "No fine print.",
    faqs: [
      { q: "What hardware do I need?", a: "The tablet or laptop you already own. KhaYin runs in the browser — nothing to lease." },
      { q: "Any per-order fees?", a: "None. One flat price per outlet. KhaYin takes 0% of your sales." },
      { q: "Can I keep my current menu and prices?", a: "Yes. Import it in minutes. Most shops ring their first order the same afternoon." },
      { q: "I'm a single shop. Is KhaYin too big for me?", a: "No — it's built for you first. Counter starts at 40,000 Ks/month for one outlet." },
      { q: "Who do I talk to when something breaks?", a: "Me. KhaYin is one person — I answer support myself." },
    ],
    faqSomething: "Something else? Email",
    faqFounderReplies: "— the founder replies.",
    ctaTitle1: "Your next rush hour,",
    ctaTitle2: "handled.",
    ctaSub: "Free for 30 days. On your own tablet.",
    ctaEmailLabel: "Work email",
    ctaPlaceholder: "you@yourteashop.com",
    ctaButton: "Start free",
    ctaError: "Please enter a valid work email.",
    ctaDonePrefix: "You’re in — check",
    ctaDoneSuffix: "for your setup link.",
    footerLine: "POS for teashops. Plans from 40,000 Ks/month per outlet.",
    footerLinks: [
      { label: "Pricing", href: "#pricing" },
      { label: "How it works", href: "#how" },
      { label: "Founder", href: "#founder" },
      { label: "FAQ", href: "#faq" },
    ],
    footerRights: "© 2026 KhaYin. All rights reserved.",
    footerTagline: "Priced for teashops.",
    categories: ["Milk Tea", "Fruit Tea", "Fresh & Brewed"] as const,
    iceLevels: ["No ice", "Less ice", "Regular", "Extra"] as const,
    toppings: [
      { id: "boba", name: "Boba pearls", price: 0.6 },
      { id: "crystal", name: "Crystal jelly", price: 0.5 },
      { id: "pudding", name: "Pudding", price: 0.5 },
      { id: "cheese-foam-top", name: "Cheese foam", price: 0.8 },
      { id: "aloe", name: "Aloe cubes", price: 0.5 },
    ],
    menuNames: {
      "classic-milk": "Classic Milk Tea",
      "brown-sugar": "Brown Sugar Boba",
      taro: "Taro Milk Tea",
      "matcha-latte": "Matcha Latte",
      "thai-tea": "Thai Tea",
      wintermelon: "Wintermelon Milk",
      "passion-fruit": "Passion Fruit Tea",
      strawberry: "Strawberry Green Tea",
      mango: "Mango Green Tea",
      grape: "Grape Yakult",
      lemon: "Fresh Lemon Tea",
      peach: "Peach Oolong",
      oolong: "Brewed Oolong",
      jasmine: "Jasmine Green",
      "black-tea": "Classic Black Tea",
      "cheese-foam": "Cheese Foam Tea",
      herbal: "Herbal Cooling Tea",
      "iced-americano-tea": "Tea Americano",
    } as Record<string, string>,
  },
  my: {
    nav: [
      { label: "ထုတ်ကုန်", href: "#features" },
      { label: "အလုပ်လုပ်ပုံ", href: "#how" },
      { label: "တွက်ချက်ရန်", href: "#calculator" },
      { label: "တည်ထောင်သူ", href: "#founder" },
      { label: "ဈေးနှုန်း", href: "#pricing" },
      { label: "မေးခွန်းများ", href: "#faq" },
    ],
    signIn: "ဝင်ရောက်ရန်",
    startFree: "အခမဲ့စတင်ရန်",
    appearance: "အပြင်အဆင်",
    heroTitle1: "လက်ဖက်ရည်ဆိုင်များအတွက် POS",
    heroTitle2: "သင့်တင့်သော ဈေးနှုန်းဖြင့်",
    heroSub1: "သကြား၊ ရေခဲ၊ အပေါ်ထည့်ပစ္စည်းများ — အားလုံး ပါဝင်သည်။",
    heroSub2: "တစ်ဆိုင်လျှင် တစ်လလျှင် ကျပ် ၄၀,၀၀၀ မှစ၍။",
    heroCta1: "ရက် ၃၀ အခမဲ့စတင်ရန်",
    heroCta2: "ဈေးနှုန်းကြည့်ရန်",
    posOnline: "အွန်လိုင်း",
    posOffline: "အော့ဖ်လိုင်း",
    posShop: "Sugarlane Tea၊ ကောင်တာ ၁",
    posHint: "ဖျော်ရည်ကို နှိပ်ပြီး စိတ်ကြိုက်ပြင်ရန်",
    posDemoNote: "စမ်းသပ်ပြထားခြင်းသာ ဖြစ်သည်။ ငွေပေးချေရန် မလိုပါ။",
    posCurrentOrder: "လက်ရှိ အော်ဒါ",
    posEmpty: "ဖျော်ရည် မရှိသေးပါ — မီနူးမှ စတင်နှိပ်ပါ။",
    posSubtotal: "စုစုပေါင်း",
    posItem: "မျိုး",
    posItems: "မျိုး",
    posTax: "အခွန် (၀%)",
    posTotal: "စုစုပေါင်း ပေးချေရန်",
    posPaid: "ပေးချေပြီးပါပြီ — အော်ဒါကို မီးဖိုချောင်သို့ ပို့ထားပါသည်",
    posNewOrder: "အော်ဒါအသစ်",
    posCharge: "ငွေကောက်ရန်",
    posCancel: "ပယ်ဖျက်ရန်",
    posSugar: "သကြားပမာဏ",
    posIce: "ရေခဲ",
    posToppings: "အပေါ်ထည့်ပစ္စည်းများ",
    posAdd: "အော်ဒါထဲထည့်ရန်",
    posSugarWord: "သကြား",
    posQuickAdd: "အမြန်ထည့်ရန်",
    posDecrease: "လျှော့ချရန်",
    posIncrease: "တိုးရန်",
    posRemove: "ဖယ်ရှားရန်",
    posCustomize: "စိတ်ကြိုက်ပြင်ရန်",
    ppTitle1: "ဆိုင်ကွင်းကြီးများအတွက် ဈေးနှုန်း။",
    ppTitle2: "လက်ဖက်ရည်ဆိုင်များက ပေးချေရခြင်း။",
    ppBody: "ယခင် POS များသည် ပထမဆုံးဖျော်ရည် မရောင်းရသေးမီ တစ်လလျှင် ကျပ် ၃၀၀,၀၀၀–၅၀၀,၀၀၀ ကုန်ကျပါသည်။ KhaYin က ထိုအခြေအနေကို အဆုံးသတ်ရန် ရည်ရွယ်ပါသည်။",
    ppF1t: "ပုံသေဈေးနှုန်းတစ်ခုတည်း",
    ppF1b: "အော်ဒါအကန့်အသတ်မရှိ။ သင့်ရောင်းအားမှ ဖြတ်တောက်ခြင်း မရှိပါ။",
    ppF2t: "သင့်ကိုယ်ပိုင် တက်ဘလက်",
    ppF2b: "ဘရောက်ဆာတွင် အလုပ်လုပ်ပါသည်။ ငှားရမ်းရန် မလိုပါ။",
    ppF3t: "ချုပ်နှောင်မှုမရှိပါ",
    ppF3b: "သင့်မီနူးနှင့် ဒေတာကို အချိန်မရွေး ထုတ်ယူနိုင်ပါသည်။",
    ppCardTitle: "လက်ဖက်ရည်ဆိုင်တစ်ခု အမှန်တကယ် ပေးချေရသောနှုန်း",
    ppPerMonth: "/လ · ဆိုင် ၁ ခု",
    ppRows: ["ယခင် POS အခကြေးငွေ", "တာမီနယ် ငှားရမ်းခ", "အော်ဒါအလိုက် ပလက်ဖောင်းကြေး", "“ပရီမီယံ ပံ့ပိုးမှု” ဖြည့်စွက်ကြေး"],
    ppLegacyTotal: "ယခင် POS စုစုပေါင်း",
    ppMo: "/လ",
    ppKeep: "သင် စုမိမည့် ပမာဏ ≈",
    ppKeepSuffix: "/လ။",
    fbTitle1: "ကောင်တာအတွက် အထူးတည်ဆောက်ထားသည်။",
    fbTitle2: "အခြားဘာမျှ မလိုပါ။",
    fb1t: "နှစ်ချက်နှိပ်အော်ဒါတင်ခြင်း",
    fb1b: "သကြား၊ ရေခဲ၊ ပုလဲပိုထည့်ရန် — တစ်ချက်နှိပ်ရုံပင်။",
    fbChips: ["သကြား ၃၀%", "ရေခဲနည်း", "+ ပုလဲ", "+ ချိစ်အမြှုပ်", "အကြီး"],
    fbAdded: "၁.၈ စက္ကန့်ဖြင့် ထည့်ပြီးပါပြီ",
    fb2t: "ပစ္စည်းကုန်ခါနီး သတိပေးချက်",
    fb2b: "ပုလဲ၊ နို့၊ လက်ဖက်ရွက်များ — မကုန်မီ သတိပေးပါသည်။",
    fbStock: [
      { name: "ပုလဲလုံး", pct: 34, warn: true },
      { name: "နို့အသန့်", pct: 62, warn: false },
      { name: "စံပယ်လက်ဖက်စိမ်း", pct: 81, warn: false },
    ],
    fbReorder: " — ပြန်မှာရန်",
    fb3t: "ရိုးရှင်းသော အစီရင်ခံစာများ",
    fb3b: "နာရီအလိုက် ရောင်းအားအကောင်းဆုံးများ။ ဇယားကွက်လုပ်စရာ မလိုပါ။",
    fbPeak: "စနေနေ့ အလုပ်အများဆုံးအချိန် · မွန်းလွဲ ၂–၄ နာရီ",
    fb4t: "ဆိုင်အားလုံး၊ ဒက်ရှ်ဘုတ်တစ်ခုတည်း",
    fb4b: "ဆိုင်ခွဲအားလုံးတွင် မီနူးနှင့် အစီရင်ခံစာများ ထပ်တူညီစေပါသည်။",
    fb4link: "ဆိုင်ခွဲများစွာ ဈေးနှုန်း",
    fb5t: "ဝန်ထမ်း PIN များ ပါဝင်သည်",
    fb5b: "တစ်ဦးချင်းကြေး မရှိပါ။ ဘယ်တော့မှ မရှိပါ။",
    fb5cta: "အခမဲ့စမ်းကြည့်ရန်",
    wfTitle1: "မွန်းလွဲပိုင်းတွင် အဆင်သင့်ဖြစ်ပါပြီ။",
    wfTitle2: "နေ့လည်စာစားချိန်တွင် ရောင်းနေပါပြီ။",
    wfTabs: [
      {
        id: "setup",
        label: "၁ · ပြင်ဆင်ရန်",
        title: "သင့်မီနူး၊ မိနစ်ပိုင်းအတွင်း အသက်ဝင်ပါပြီ။",
        body: "ဖျော်ရည်၊ အရွယ်အစား၊ သကြား၊ ရေခဲ၊ အပေါ်ထည့်ပစ္စည်းများ။ တစ်ကြိမ်သာ လုပ်ရပါသည်။",
        points: ["ယခင် POS မှ တင်သွင်းရန်", "သင့်ကိုယ်ပိုင် တက်ဘလက်တွင် အလုပ်လုပ်ပါသည်"],
        rows: [
          { name: "Classic Milk Tea", meta: "သကြား · ရေခဲ · အပေါ်ထည့်ပစ္စည်း ၆ မျိုး", price: 4.9 },
          { name: "Brown Sugar Boba", meta: "သကြား · ရေခဲ · အပေါ်ထည့်ပစ္စည်း ၆ မျိုး", price: 5.9 },
          { name: "Passion Fruit Tea", meta: "သကြား · ရေခဲ · အပေါ်ထည့်ပစ္စည်း ၆ မျိုး", price: 5.2 },
        ],
        foot: "ကောင်တာ ၁ တွင် အသက်ဝင်နေပါပြီ",
      },
      {
        id: "sell",
        label: "၂ · ရောင်းချရန်",
        title: "နေ့လည်စာမစားမီ အော်ဒါများ တက်နေပါပြီ။",
        body: "ဖျော်ရည်၊ သကြား၊ ရေခဲ၊ အပေါ်ထည့်ပစ္စည်းများ။ စက္ကန့် ၆ စက္ကန့်သာ ကြာပါသည်။",
        points: ["နံပါတ်တပ် ထုတ်ယူရန် စောင့်ဆိုင်းစာရင်း", "ဝန်ထမ်းများ တစ်ရက်တည်းဖြင့် တတ်ကျွမ်းပါသည်"],
        rows: [
          { no: "#1048", item: "Brown Sugar Boba · ၅၀% · ရေခဲနည်း", status: "အဆင်သင့်", tone: "bg-emerald-100 text-emerald-800" },
          { no: "#1049", item: "Taro Milk Tea · ၃၀% · ရေခဲမပါ · +ပူတင်း", status: "ပြုလုပ်နေဆဲ", tone: "bg-amber-100 text-amber-800" },
          { no: "#1050", item: "Mango Green Tea · ၇၀% · ရေခဲပုံမှန်", status: "စောင့်ဆိုင်းဆဲ", tone: "bg-muted text-muted-foreground" },
        ],
        foot: "ပျမ်းမျှ အော်ဒါတစ်ခု: စက္ကန့် ၆ စက္ကန့်",
      },
      {
        id: "grow",
        label: "၃ · တိုးတက်ရန်",
        title: "သင့်ဆိုင်ကို သိရှိနိုင်ပါပြီ။",
        body: "ရောင်းအားအကောင်းဆုံးများ၊ လူများဆုံးအချိန်များ၊ ပစ္စည်းလျော့နည်းမှုများ — တစ်ချက်ကြည့်ရုံဖြင့်။",
        points: ["နာရီအလိုက် ရောင်းအား အစီရင်ခံစာများ", "ဆိုင်ခွဲများစွာ ဒက်ရှ်ဘုတ်"],
        stats: [
          { label: "ယနေ့", valueUsd: 1284, delta: "+၁၂%" },
          { label: "ပျမ်းမျှ တစ်ဦးချင်းသုံးငွေ", valueUsd: 8.4, delta: "+၄%" },
          { label: "အော်ဒါများ", valueUsd: null, valueText: "၁၅၃", delta: "+၉%" },
        ],
      },
    ],
    calcTitle1: "သင့်ဂဏန်းများကို တွက်ချက်ပါ။",
    calcTitle2: "ကွာခြားချက်ကို သင်စုမိပါစေ။",
    calcOutlets: "ဆိုင်ခွဲများ",
    calcOrders: "တစ်ဆိုင်လျှင် တစ်နေ့အော်ဒါ",
    calcLegacy: "ယခင် POS",
    calcKeepYear: "တစ်နှစ်လျှင် သင်စုမိမည့် ပမာဏ",
    calcBack: "သင့်ဆိုင်ထဲသို့ ပြန်ရောက်လာပါသည်။ လတိုင်း။",
    calcCta: "ရက် ၃၀ အခမဲ့စတင်ရန်",
    calcNote: "ခန့်မှန်းခြေ။ ယခင် POS = အခကြေးငွေ + ငှားရမ်းခ + အော်ဒါအလိုက် ကြေးများ။",
    calcMo: "/လ",
    calcYr: "/နှစ်",
    founderTitle1: "တည်ထောင်သူတစ်ဦးတည်း။",
    founderTitle2: "ကတိတစ်ခုတည်း။",
    founderBody: [
      "၂၀၂၆ ခုနှစ်တွင် လက်ဖက်ရည်ဆိုင် ၄၀ ခုကို လေ့လာခဲ့ပါသည်။ အားလုံးသည် POS အတွက် အလွန်အကျွံ ပေးချေနေကြရပြီး၊ အချို့တွင် POS ပင် မရှိခဲ့ကြပါ။",
      "ထို့ကြောင့် KhaYin ကို တည်ဆောက်ခဲ့ပါသည်- မြန်ဆန်သော ပြုပြင်ရွေးချယ်မှုများ၊ သင့်ကိုယ်ပိုင် တက်ဘလက်၊ တစ်လ ကျပ် ၄၀,၀၀၀ မှစ၍။",
      "KhaYin သည် ဈေးကြီးလာပါက၊ KhaYin ဟူသော အမည်ပင် မထိုက်တန်တော့ပါ။",
    ],
    founderName: "KhaYin တည်ထောင်သူ",
    founderRole: "ပံ့ပိုးမှုစာတိုင်းကို ကိုယ်တိုင် ဖြေကြားပေးပါသည်။",
    promises: [
      { title: "ပုံသေဈေးနှုန်းတစ်ခုတည်း", body: "အော်ဒါအလိုက် ကြေးမရှိပါ။ မမျှော်လင့်သော ဖြည့်စွက်ကြေးများ မရှိပါ။" },
      { title: "လက်ဖက်ရည်ဆိုင်များအတွက် ပထမဦးစားပေး", body: "သကြား၊ ရေခဲ၊ အပေါ်ထည့်ပစ္စည်းများကို အလယ်ဗဟိုတွင် ထားရှိပါသည် — နောက်ဆုံး စဉ်းစားရမည့်အရာ မဟုတ်ပါ။" },
      { title: "တည်ထောင်သူနှင့် တိုက်ရိုက် စကားပြောပါ", body: "KhaYin သည် လူတစ်ဦးတည်းဖြင့် တည်ဆောက်ထားပါသည်။ ပံ့ပိုးမှုကို ကိုယ်တိုင် ပေးပါသည်၊ စောင့်ဆိုင်းစာရင်းထဲတွင် မထားပါ။" },
    ],
    pricingTitle1: "ပုံသေဈေးနှုန်း။",
    pricingTitle2: "အော်ဒါအလိုက် ကြေး မရှိပါ။",
    pricingSub: "ရက် ၃၀ အခမဲ့။ ထို့နောက် တစ်လ ကျပ် ၄၀,၀၀၀ မှစ၍။",
    pricingMonthly: "လစဉ်",
    pricingYearly: "နှစ်စဉ်",
    pricingPerOutlet: "တစ်ဆိုင်လျှင်",
    pricingMo: "/လ",
    pricingYearlySuffix: "၊ နှစ်စဉ်",
    pricingPlans: [
      {
        name: "Counter",
        tagline: "ဆိုင်တစ်ခု။ လိုအပ်သော အားလုံး ပါဝင်သည်။",
        monthly: 19,
        yearly: 15,
        features: ["သကြား၊ ရေခဲနှင့် အပေါ်ထည့်ပစ္စည်း ပြုပြင်ရွေးချယ်မှုများ", "အော်ဒါအကန့်အသတ်မရှိ", "ဝန်ထမ်း PIN များ ပါဝင်သည်", "နေ့စဉ် ရောင်းအား အစီရင်ခံစာများ", "ဆိုင် ၁ ခု · မှတ်ပုံတင် ၂ ခု"],
        cta: "အခမဲ့စတင်ရန်",
      },
      {
        name: "Counter +",
        tagline: "အလုပ်များသောဆိုင်များ။ လူများချိန်အတွက် အဆင်သင့်။",
        monthly: 29,
        yearly: 24,
        features: ["Counter ရှိ အားလုံး ပါဝင်သည်", "ပစ္စည်းကုန်ခါနီး သတိပေးချက်များ", "ထုတ်ယူရန် စောင့်ဆိုင်းစာရင်း", "ရောင်းအားအကောင်းဆုံး လေ့လာဆန်းစစ်မှုများ", "တစ်ရက်တည်း ပံ့ပိုးမှု"],
        cta: "အခမဲ့စတင်ရန်",
      },
      {
        name: "Chain",
        tagline: "ဆိုင်ခွဲ ၃ ခုနှင့်အထက်။ ဒက်ရှ်ဘုတ်တစ်ခု။",
        monthly: 15,
        yearly: 12,
        features: ["Counter + ရှိ အားလုံး ပါဝင်သည်", "ဆိုင်ခွဲအားလုံးတွင် မီနူးများ ထပ်တူညီစေခြင်း", "ဆိုင်ခွဲအလိုက် အစီရင်ခံစာများ", "တည်ထောင်သူကိုယ်တိုင် လေ့ကျင့်ပေးခြင်း"],
        cta: "တည်ထောင်သူနှင့် စကားပြောရန်",
      },
    ],
    pricingFoot: "KhaYin သည် သင့်ရောင်းအားမှ",
    pricingFootBold: "၀%",
    pricingFootEnd: "သာ ယူပါသည်။",
    pricingRateNote: "ကျပ် ဈေးနှုန်းများကို ခန့်မှန်းတွက်ချက်ပြထားခြင်းဖြစ်ပြီး ၁ ဒေါ်လျှင် ကျပ် ၂,၁၀၀ နှုန်းဖြင့် တွက်ချက်ထားပါသည်။",
    faqTitle1: "ရိုးရှင်းသော အဖြေများ။",
    faqTitle2: "သေးငယ်သော စာသားများ မရှိပါ။",
    faqs: [
      { q: "မည်သည့် ဟာ့ဒ်ဝဲများ လိုအပ်ပါသနည်း။", a: "သင့်တွင် ရှိပြီးသား တက်ဘလက် သို့မဟုတ် လက်ပ်တော့သာ လိုအပ်ပါသည်။ KhaYin သည် ဘရောက်ဆာတွင် အလုပ်လုပ်ပါသည် — ငှားရမ်းရန် မလိုပါ။" },
      { q: "အော်ဒါအလိုက် ကြေးများ ရှိပါသလား။", a: "မရှိပါ။ တစ်ဆိုင်လျှင် ပုံသေဈေးနှုန်းတစ်ခုတည်းသာ ပေးချေရပါသည်။ KhaYin သည် သင့်ရောင်းအားမှ ၀% သာ ယူပါသည်။" },
      { q: "လက်ရှိ မီနူးနှင့် ဈေးနှုန်းများကို ဆက်လက် အသုံးပြုနိုင်ပါသလား။", a: "ရပါသည်။ မိနစ်ပိုင်းအတွင်း တင်သွင်းနိုင်ပါသည်။ ဆိုင်အများစုသည် ထိုနေ့တွင်ပင် ပထမဆုံး အော်ဒါကို ရိုက်သွင်းနိုင်ကြပါသည်။" },
      { q: "ကျွန်တော်/ကျွန်မသည် ဆိုင်သေးတစ်ခုတည်း ဖွင့်ထားပါသည်။ KhaYin က ကြီးလွန်းနေမည်လား။", a: "မကြီးလွန်းပါ — သင်တို့အတွက်သာ အဓိက တည်ဆောက်ထားပါသည်။ Counter သည် တစ်ဆိုင်လျှင် တစ်လ ကျပ် ၄၀,၀၀၀ မှစ၍ ဖြစ်ပါသည်။" },
      { q: "တစ်ခုခု ပျက်စီးပါက မည်သူနှင့် ဆက်သွယ်ရမည်နည်း။", a: "ကျွန်တော့်ထံသို့သာ ဆက်သွယ်ပါ။ KhaYin သည် လူတစ်ဦးတည်းဖြင့် တည်ဆောက်ထားပါသည် — ပံ့ပိုးမှုကို ကိုယ်တိုင် ဖြေကြားပေးပါသည်။" },
    ],
    faqSomething: "အခြားမေးခွန်း ရှိသေးပါက အီးမေးလ် ပို့ပါ-",
    faqFounderReplies: "— တည်ထောင်သူကိုယ်တိုင် ဖြေကြားပေးပါမည်။",
    ctaTitle1: "သင့်နောက်ထပ် လူများချိန်၊",
    ctaTitle2: "အေးဆေးစွာ ကိုင်တွယ်နိုင်ပါပြီ။",
    ctaSub: "ရက် ၃၀ အခမဲ့။ သင့်ကိုယ်ပိုင် တက်ဘလက်တွင်။",
    ctaEmailLabel: "အလုပ်အီးမေးလ်",
    ctaPlaceholder: "you@yourteashop.com",
    ctaButton: "အခမဲ့စတင်ရန်",
    ctaError: "မှန်ကန်သော အီးမေးလ်လိပ်စာ ထည့်သွင်းပါ။",
    ctaDonePrefix: "ပြီးပါပြီ —",
    ctaDoneSuffix: "သို့ သင့်စတင်ပြင်ဆင်ရန် လင့်ခ်ကို ပို့ထားပါသည်။",
    footerLine: "လက်ဖက်ရည်ဆိုင်များအတွက် POS။ တစ်ဆိုင်လျှင် တစ်လ ကျပ် ၄၀,၀၀၀ မှစ၍။",
    footerLinks: [
      { label: "ဈေးနှုန်း", href: "#pricing" },
      { label: "အလုပ်လုပ်ပုံ", href: "#how" },
      { label: "တည်ထောင်သူ", href: "#founder" },
      { label: "မေးခွန်းများ", href: "#faq" },
    ],
    footerRights: "© ၂၀၂၆ KhaYin။ မူပိုင်ခွင့် အားလုံး ထိန်းသိမ်းထားပါသည်။",
    footerTagline: "လက်ဖက်ရည်ဆိုင်များအတွက် တန်ဖိုးရှိသော ဈေးနှုန်း။",
    categories: ["နို့လက်ဖက်ရည်", "သစ်သီးလက်ဖက်ရည်", "ဖျော်ရည်အသန့်"] as const,
    iceLevels: ["ရေခဲမပါ", "ရေခဲနည်း", "ပုံမှန်", "ရေခဲပို"] as const,
    toppings: [
      { id: "boba", name: "ပုလဲလုံး", price: 0.6 },
      { id: "crystal", name: "ဂျယ်လီကြည်လင်", price: 0.5 },
      { id: "pudding", name: "ပူတင်း", price: 0.5 },
      { id: "cheese-foam-top", name: "ချိစ်အမြှုပ်", price: 0.8 },
      { id: "aloe", name: "ရှားစောင်းလက်ပတ်", price: 0.5 },
    ],
    menuNames: {
      "classic-milk": "Classic Milk Tea",
      "brown-sugar": "Brown Sugar Boba",
      taro: "Taro Milk Tea",
      "matcha-latte": "Matcha Latte",
      "thai-tea": "Thai Tea",
      wintermelon: "Wintermelon Milk",
      "passion-fruit": "Passion Fruit Tea",
      strawberry: "Strawberry Green Tea",
      mango: "Mango Green Tea",
      grape: "Grape Yakult",
      lemon: "Fresh Lemon Tea",
      peach: "Peach Oolong",
      oolong: "Brewed Oolong",
      jasmine: "Jasmine Green",
      "black-tea": "Classic Black Tea",
      "cheese-foam": "Cheese Foam Tea",
      herbal: "Herbal Cooling Tea",
      "iced-americano-tea": "Tea Americano",
    } as Record<string, string>,
  },
} as const;

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param === "my" || param === "en") return param;
    const stored = localStorage.getItem("khayin-lang");
    return stored === "my" || stored === "en" ? stored : "en";
  });
  const [currency, setCurrencyState] = useState<Currency>(() => {
    const param = new URLSearchParams(window.location.search).get("cur");
    if (param === "USD" || param === "MMK") return param;
    const stored = localStorage.getItem("khayin-cur");
    return stored === "USD" || stored === "MMK" ? stored : "MMK";
  });

  useEffect(() => {
    document.documentElement.lang = lang === "my" ? "my" : "en";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("khayin-lang", l);
  };
  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    localStorage.setItem("khayin-cur", c);
  };

  const money = (usd: number) =>
    currency === "MMK" ? fmtMMK(usd * USD_TO_MMK) : fmtUSD(usd);
  const mmk = (usd: number) => fmtMMK(usd * USD_TO_MMK);

  return (
    <MoneyCtx.Provider value={{ lang, setLang, currency, setCurrency, t: DICT[lang] as never, money, mmk }}>
      {children}
    </MoneyCtx.Provider>
  );
}
