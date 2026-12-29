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
    heroSub1: "Set it up around your own menu.",
    heroSub2: "Add sugar, ice and toppings your way. From 40,000 Ks/month, per outlet.",
    heroCta1: "Start free for 30 days",
    heroCta2: "See pricing",
    posOnline: "Online",
    posOffline: "Offline",
    posShop: "Sugarlane Tea, Counter 1",
    posHint: "Tap a drink to customize",
    posDemoNote: "Sample menu for demo only — every shop\u2019s menu is different. Nothing is charged.",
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
    fb1b: "Sugar, ice, toppings — set up your way, one tap deep.",
    fbChips: ["Sugar 30%", "Less ice", "+ Boba", "+ Cheese foam", "Large"],
    fbAdded: "Added in 1.8s",
    fb2t: "Stock alerts",
    fb2b: "Get warned before any ingredient you track runs low.",
    fbStock: [
      { name: "Ingredient A", pct: 34, warn: true },
      { name: "Ingredient B", pct: 62, warn: false },
      { name: "Ingredient C", pct: 81, warn: false },
    ],
    fbReorder: " — reorder",
    fb3t: "Reports in plain English",
    fb3b: "Best sellers by hour. No spreadsheet homework.",
    fbPeak: "Saturday peak · 2–4pm",
    fb4t: "Every outlet, one dashboard",
    fb4b: "Every outlet\u2019s menu and reports, from one place.",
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
          { name: "Classic Milk Tea", meta: "Sugar · Ice · Toppings", price: 4.9 },
          { name: "Brown Sugar Boba", meta: "Sugar · Ice · Toppings", price: 5.9 },
          { name: "Passion Fruit Tea", meta: "Sugar · Ice · Toppings", price: 5.2 },
        ],
        foot: "Sample menu — every shop sets up its own",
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
      { title: "Built for teashops first", body: "Set up around your own menu and modifiers." },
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
        features: ["Menu & modifier setup, your way", "Unlimited orders", "Staff PINs included", "Daily sales reports", "1 outlet · 2 registers"],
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
        features: ["Everything in Counter +", "Edit every outlet\u2019s menu from one place", "Per-outlet reports", "Founder-led onboarding"],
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
    ctaTitle1: "Try it today.",
    ctaTitle2: "Free for 30 days.",
    ctaSub: "Add your own menu and try it free. No card needed.",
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
      { label: "လုပ်ဆောင်ချက်", href: "#features" },
      { label: "အသုံးပြုပုံ", href: "#how" },
      { label: "တွက်ကြည့်ရန်", href: "#calculator" },
      { label: "တည်ထောင်သူ", href: "#founder" },
      { label: "ဈေးနှုန်း", href: "#pricing" },
      { label: "မေးခွန်းများ", href: "#faq" },
    ],
    signIn: "အကောင့်ဝင်ရန်",
    startFree: "အခမဲ့ စမ်းသုံးရန်",
    appearance: "အမှောင်အလင်း",
    heroTitle1: "လက်ဖက်ရည်ဆိုင်အတွက် POS",
    heroTitle2: "ဈေးလည်းသင့်မည်။",
    heroSub1: "ကိုယ့်ဆိုင်မီနူးအတိုင်း ပြင်ဆင်သုံးနိုင်သည်။",
    heroSub2: "သကြား၊ ရေခဲ၊ အပေါ်ထည့်များကိုလည်း ကိုယ့်မီနူးအတိုင်း ထည့်နိုင်သည်။ တစ်လ 40,000 ကျပ်မှ စမည်။",
    heroCta1: "ရက် 30 အခမဲ့ စမ်းသုံးရန်",
    heroCta2: "ဈေးနှုန်းများ ကြည့်ရန်",
    posOnline: "အွန်လိုင်း",
    posOffline: "အော့ဖ်လိုင်း",
    posShop: "Sugarlane Tea၊ ကောင်တာ 1",
    posHint: "သောက်စရာကို နှိပ်ပြီး ပြင်ရန်",
    posDemoNote: "စမ်းပြထားတဲ့ မီနူးနမူနာပါ။ ဆိုင်တိုင်းရဲ့ မီနူးက မတူပါ။ ငွေအစစ်မကောက်ပါ။",
    posCurrentOrder: "လက်ရှိ အော်ဒါ",
    posEmpty: "ဘာမှ မရှိသေးပါ — မီနူးမှ ရွေးပါ။",
    posSubtotal: "စုစုပေါင်း",
    posItem: "ခွက်",
    posItems: "ခွက်",
    posTax: "အခွန် (0%)",
    posTotal: "စုစုပေါင်း",
    posPaid: "ငွေရှင်းပြီးပါပြီ — မီးဖိုချောင်သို့ ပို့ထားသည်",
    posNewOrder: "နောက်အော်ဒါယူရန်",
    posCharge: "ငွေရှင်းရန်",
    posCancel: "မထည့်တော့ပါ",
    posSugar: "သကြား",
    posIce: "ရေခဲ",
    posToppings: "အပေါ်ထည့်",
    posAdd: "အော်ဒါထဲထည့်ရန်",
    posSugarWord: "သကြား",
    posQuickAdd: "ချက်ချင်းထည့်ရန်",
    posDecrease: "လျှော့ရန်",
    posIncrease: "တိုးရန်",
    posRemove: "ဖျက်ရန်",
    posCustomize: "ပြင်ရန်",
    ppTitle1: "ကြီးကြီးကျယ်ကျယ် POS ဈေးများ။",
    ppTitle2: "ဆိုင်သေးတွေ ပေးနေရသည်။",
    ppBody: "POS အဟောင်းသုံးရင် ပထမဆုံးတစ်ခွက် မရောင်းရသေးခင် တစ်လ ကျပ် 300,000–500,000 ကုန်နေပြီ။ ဒါကို ရပ်တန့်ချင်သည်။",
    ppF1t: "တစ်ဈေးတည်း",
    ppF1b: "အော်ဒါ ဘယ်လောက်ရောင်းရောင်း အပိုမယူ။",
    ppF2t: "ကိုယ့်တက်ဘလက်နဲ့ပဲ",
    ppF2b: "ဘရောက်ဆာထဲမှာပဲ သုံးရုံပဲ။ ငှားစရာ မလို။",
    ppF3t: "ထွက်ချင်ရင် ထွက်နိုင်သည်",
    ppF3b: "မီနူးနဲ့ အချက်အလက်ကို အချိန်မရွေး ထုတ်ယူနိုင်သည်။",
    ppCardTitle: "ဆိုင်တစ်ဆိုင်အမှန်ပေးရသည့်စရိတ်",
    ppPerMonth: "/လ · ဆိုင်တစ်ခု",
    ppRows: ["POS လစဉ်ကြေး", "စက်ငှားခ", "အော်ဒါတစ်ခု ကောက်ကြေး", "“ပရီမီယမ်” အပိုကြေး"],
    ppLegacyTotal: "POS အဟောင်း စုစုပေါင်း",
    ppMo: "/လ",
    ppKeep: "သင်စုမိမည် ≈",
    ppKeepSuffix: "/လ",
    fbTitle1: "ကောင်တာအတွက်။",
    fbTitle2: "ဒါပဲ လိုသည်။",
    fb1t: "နှစ်ချက်တည်းနဲ့ အော်ဒါတင်",
    fb1b: "ဖျော်ရည်တိုင်းအတွက် သကြား၊ ရေခဲ၊ အပေါ်ထည့်များကို ကိုယ့်မီနူးအတိုင်း တစ်ချက်နှိပ်ရုံပဲ။",
    fbChips: ["သကြား 30%", "ရေခဲနည်း", "+ ပုလဲ", "+ ချိစ်အမြှုပ်", "အကြီး"],
    fbAdded: "1.8 စက္ကန့်နဲ့ အော်ဒါထဲ ရောက်သွား",
    fb2t: "ပစ္စည်း ကုန်တော့မည် သတိပေး",
    fb2b: "သင်မှတ်ထားတဲ့ ကုန်ကြမ်းတိုင်း ကုန်ခါနီးရင် သတိပေးမည်။",
    fbStock: [
      { name: "ကုန်ကြမ်း က", pct: 34, warn: true },
      { name: "ကုန်ကြမ်း ခ", pct: 62, warn: false },
      { name: "ကုန်ကြမ်း ဂ", pct: 81, warn: false },
    ],
    fbReorder: " — ပြန်မှာသင့်ပြီ",
    fb3t: "နားလည်လွယ်တဲ့ အစီရင်ခံစာ",
    fb3b: "ဘယ်အချိန် ဘာအရောင်းဆုံးလဲ တန်းသိမည်။",
    fbPeak: "စနေနေ့ လူအများဆုံးအချိန် · မွန်းလွဲ 2–4 နာရီ",
    fb4t: "ဆိုင်ခွဲအားလုံး ဒက်ရှ်ဘုတ်တစ်ခုတည်း",
    fb4b: "ဆိုင်ခွဲတိုင်းရဲ့ မီနူးနဲ့ အစီရင်ခံစာကို တစ်နေရာတည်းမှ ကြည့်နိုင်သည်။",
    fb4link: "ဆိုင်ခွဲ ဈေးနှုန်းကြည့်ရန်",
    fb5t: "ဝန်ထမ်း PIN ပါပြီးသား",
    fb5b: "လူအရေအတွက်အလိုက် ကြေး မရှိ။",
    fb5cta: "အခမဲ့ စမ်းသုံးရန်",
    wfTitle1: "နေ့ခင်းတည်းက သုံးလို့ရပြီ။",
    wfTitle2: "နေ့လည်စာ မစားမီ ရောင်းနေပြီ။",
    wfTabs: [
      {
        id: "setup",
        label: "1 · ပြင်ဆင်ရန်",
        title: "မီနူး မိနစ်ပိုင်းနဲ့ အဆင်သင့်။",
        body: "အရသာ၊ အရွယ်၊ သကြား၊ ရေခဲ၊ အပေါ်ထည့်။ တစ်ခါတည်းထည့်ရုံပဲ။",
        points: ["POS အဟောင်းမှ မီနူးကို ရွှေ့မည်", "ကိုယ့်တက်ဘလက်နဲ့ပဲ သုံးမည်"],
        rows: [
          { name: "Classic Milk Tea", meta: "သကြား · ရေခဲ · အပေါ်ထည့်", price: 4.9 },
          { name: "Brown Sugar Boba", meta: "သကြား · ရေခဲ · အပေါ်ထည့်", price: 5.9 },
          { name: "Passion Fruit Tea", meta: "သကြား · ရေခဲ · အပေါ်ထည့်", price: 5.2 },
        ],
        foot: "နမူနာမီနူးပါ — ဆိုင်တိုင်းက ကိုယ့်အတိုင်း ပြင်နိုင်သည်",
      },
      {
        id: "sell",
        label: "2 · ရောင်းရန်",
        title: "နေ့လည်မတိုင်မီ အော်ဒါတက်နေပြီ။",
        body: "အရသာ၊ သကြား၊ ရေခဲ၊ အပေါ်ထည့်။ 6 စက္ကန့်ပဲ ကြာမည်။",
        points: ["နံပါတ်နဲ့ ထုတ်ပေးရန် အတန်း", "ဝန်ထမ်းက တစ်ရက်တည်း တတ်ကျွမ်းမည်"],
        rows: [
          { no: "#1048", item: "Brown Sugar Boba · 50% · ရေခဲနည်း", status: "ရပြီ", tone: "bg-emerald-100 text-emerald-800" },
          { no: "#1049", item: "Taro Milk Tea · 30% · ရေခဲမပါ · +ပူတင်း", status: "ဖျော်နေဆဲ", tone: "bg-amber-100 text-amber-800" },
          { no: "#1050", item: "Mango Green Tea · 70% · ရေခဲပုံမှန်", status: "စောင့်နေဆဲ", tone: "bg-muted text-muted-foreground" },
        ],
        foot: "အော်ဒါတစ်ခု ပျမ်းမျှ 6 စက္ကန့်",
      },
      {
        id: "grow",
        label: "3 · ကြီးထွားရန်",
        title: "ကိုယ့်ဆိုင်အခြေအနေကို သိမည်။",
        body: "ဘာရောင်းရဆုံး၊ ဘယ်အချိန် လူများဆုံး၊ ဘာနည်းနေပြီလဲ — တစ်ချက်ကြည့်ရုံပဲ။",
        points: ["နာရီအလိုက် ရောင်းအား အစီရင်ခံစာ", "ဆိုင်ခွဲ ဒက်ရှ်ဘုတ်"],
        stats: [
          { label: "ဒီနေ့", valueUsd: 1284, delta: "+12%" },
          { label: "ပျမ်းမျှ တစ်ခွက်", valueUsd: 8.4, delta: "+4%" },
          { label: "အော်ဒါများ", valueUsd: null, valueText: "153", delta: "+9%" },
        ],
      },
    ],
    calcTitle1: "ကိုယ့်ဂဏန်းကို ကိုယ်တိုင်တွက်ကြည့်။",
    calcTitle2: "ကွာခြားချက်က သင့်ငွေပဲ။",
    calcOutlets: "ဆိုင်ခွဲအရေအတွက်",
    calcOrders: "တစ်ဆိုင်လျှင် တစ်နေ့ အော်ဒါ",
    calcLegacy: "POS အဟောင်း",
    calcKeepYear: "တစ်နှစ်လျှင် သင်စုမိမည့် ငွေ",
    calcBack: "ဒီငွေက သင့်ဆိုင်ထဲ ပြန်ရောက်လာမည်။ လတိုင်း။",
    calcCta: "ရက် 30 အခမဲ့ စမ်းသုံးရန်",
    calcNote: "ခန့်မှန်းခြေပါ။ POS အဟောင်း = လစဉ်ကြေး + စက်ငှားခ + အော်ဒါကြေး။",
    calcMo: "/လ",
    calcYr: "/နှစ်",
    founderTitle1: "တည်ထောင်သူ တစ်ယောက်တည်း။",
    founderTitle2: "ကတိ တစ်ခုတည်းပဲ။",
    founderBody: [
      "2026 မှာ လက်ဖက်ရည်ဆိုင် 40 ခုကို သွားကြည့်ခဲ့သည်။ အကုန်လုံး POS အတွက် အပိုကုန်နေကြသည်။ တချို့ဆိုင်တွေမှာဆို POS ကိုပဲ မသုံးရသေးဘူး။",
      "ဒါကြောင့် KhaYin ကို လုပ်ခဲ့သည် — မြန်မြန်ဆန်ဆန် သုံးရမည်၊ ကိုယ့်တက်ဘလက်နဲ့ပဲ သုံးမည်၊ တစ်လ 40,000 ကျပ်မှ စမည်။",
      "KhaYin က ဈေးကြီးလာရင် KhaYin မဟုတ်တော့ဘူး။",
    ],
    founderName: "KhaYin တည်ထောင်သူ",
    founderRole: "မေးသမျှစာတိုင်းကို ကိုယ်တိုင်ပဲ ဖြေပါသည်။",
    promises: [
      { title: "တစ်ဈေးတည်း", body: "အော်ဒါကြေး မရှိ။ အပိုကြေး မရှိ။" },
      { title: "လက်ဖက်ရည်ဆိုင်အတွက်ပဲ", body: "ကိုယ့်ဆိုင်မီနူးအတိုင်း ပြင်ဆင်နိုင်တာကို အဓိကထားလုပ်ထားသည်။" },
      { title: "တည်ထောင်သူနဲ့ တိုက်ရိုက်ပြော", body: "KhaYin က လူတစ်ယောက်တည်းလုပ်ထားတာ။ ကူညီမှုက ကျွန်တော့်ဆီကပဲ ရမည် — အတန်းစောင့်စရာ မလို။" },
    ],
    pricingTitle1: "တစ်ဈေးတည်း။",
    pricingTitle2: "အော်ဒါကြေး မရှိ။",
    pricingSub: "ရက် 30 အခမဲ့။ ပြီးရင် တစ်လ 40,000 ကျပ်မှ စမည်။",
    pricingMonthly: "လစဉ်",
    pricingYearly: "နှစ်စဉ်",
    pricingPerOutlet: "တစ်ဆိုင်လျှင်",
    pricingMo: "/လ",
    pricingYearlySuffix: "၊ နှစ်စဉ်",
    pricingPlans: [
      {
        name: "Counter",
        tagline: "ဆိုင်တစ်ဆိုင်။ လိုတာအကုန် ပါမည်။",
        monthly: 19,
        yearly: 15,
        features: ["ကိုယ့်မီနူးအတိုင်း ပြင်ဆင်ရန်", "အော်ဒါ အကန့်အသတ်မရှိ", "ဝန်ထမ်း PIN ပါပြီးသား", "နေ့စဉ် ရောင်းအား အစီရင်ခံစာ", "ဆိုင် 1 ခု · ကောင်တာ 2 ခု"],
        cta: "အခမဲ့ စမ်းသုံးရန်",
      },
      {
        name: "Counter +",
        tagline: "လူများတဲ့ဆိုင်။ အချိန်ကျပ်လည်း မကြောက်ရ။",
        monthly: 29,
        yearly: 24,
        features: ["Counter ထဲက အကုန် ပါမည်", "ပစ္စည်း ကုန်တော့မည် သတိပေး", "နံပါတ်နဲ့ ထုတ်ပေးရန် အတန်း", "ရောင်းအားကောင်းဆုံး ဆန်းစစ်ချက်", "တစ်ရက်တည်း ကူညီပေးမည်"],
        cta: "အခမဲ့ စမ်းသုံးရန်",
      },
      {
        name: "Chain",
        tagline: "ဆိုင်ခွဲ 3 ခုနှင့်အထက်။ ဒက်ရှ်ဘုတ် တစ်ခုတည်း။",
        monthly: 15,
        yearly: 12,
        features: ["Counter + ထဲက အကုန် ပါမည်", "ဆိုင်ခွဲတိုင်း မီနူးကို တစ်နေရာတည်းမှ ပြင်နိုင်သည်", "ဆိုင်ခွဲအလိုက် အစီရင်ခံစာ", "တည်ထောင်သူကိုယ်တိုင် ကူညီပြင်ဆင်ပေးမည်"],
        cta: "တည်ထောင်သူနှင့် စကားပြောရန်",
      },
    ],
    pricingFoot: "KhaYin က သင့်ရောင်းအားထဲက",
    pricingFootBold: "0%",
    pricingFootEnd: "ပဲ ယူပါသည်။",
    pricingRateNote: "ကျပ်ဈေးများမှာ 1 ဒေါ်လျှင် ကျပ် 2,100 နှုန်းဖြင့် ခန့်မှန်းတွက်ပြထားခြင်းပါ။",
    faqTitle1: "မေးတတ်တာတွေ။",
    faqTitle2: "ရှင်းရှင်းလင်းလင်း ဖြေထားသည်။",
    faqs: [
      { q: "ဘာစက်တွေ လိုသလဲ။", a: "သင့်မှာ ရှိပြီးသား တက်ဘလက် (သို့) လက်ပ်တော့ပဲ လိုသည်။ KhaYin က ဘရောက်ဆာထဲမှာ သုံးရုံပဲ — စက် ငှားစရာ မလို။" },
      { q: "အော်ဒါကြေး ရှိသလား။", a: "မရှိပါ။ တစ်ဆိုင်လျှင် တစ်ဈေးတည်းပဲ ပေးရမည်။ KhaYin က သင့်ရောင်းအားထဲက 0% ပဲ ယူပါသည်။" },
      { q: "လက်ရှိ မီနူးနဲ့ ဈေးတွေကို ဆက်သုံးလို့ ရလား။", a: "ရပါသည်။ မိနစ်ပိုင်းနဲ့ ရွှေ့ထည့်နိုင်သည်။ ဆိုင်တော်တော်များများက ထိုနေ့မှာပဲ ပထမအော်ဒါကို တင်နိုင်ကြသည်။" },
      { q: "ကျွန်တော်က ဆိုင်တစ်ဆိုင်တည်း။ KhaYin က ကြီးလွန်းသွားမလား။", a: "မကြီးလွန်းပါ — ဒီလိုဆိုင်အတွက်ပဲ လုပ်ထားတာပါ။ Counter က တစ်လ 40,000 ကျပ်မှ စမည်။" },
      { q: "တစ်ခုခုဖြစ်ရင် ဘယ်သူ့ကို ဆက်သွယ်ရမလဲ။", a: "ကျွန်တော့်ကိုပဲ ဆက်သွယ်ပါ။ KhaYin က လူတစ်ယောက်တည်း လုပ်ထားတာဆိုတော့ ကူညီမှုကိုလည်း ကျွန်တော့်ကိုယ်တိုင်ပဲ ပေးပါသည်။" },
    ],
    faqSomething: "အခြားသိချင်တာ ရှိရင် အီးမေးလ်ပို့ပါ",
    faqFounderReplies: "— တည်ထောင်သူကိုယ်တိုင် ဖြေပေးမည်။",
    ctaTitle1: "ဒီနေ့ပဲ စမ်းသုံးကြည့်ပါ။",
    ctaTitle2: "ရက် 30 အခမဲ့ပါ။",
    ctaSub: "သင့်ဆိုင်မီနူးကို ထည့်ပြီး စမ်းသုံးကြည့်ပါ။ ကတ်ပေးစရာ မလိုပါ။",
    ctaEmailLabel: "အီးမေးလ်",
    ctaPlaceholder: "you@yourteashop.com",
    ctaButton: "အခမဲ့ စမ်းသုံးရန်",
    ctaError: "အီးမေးလ်လိပ်စာ မှန်မှန်ထည့်ပေးပါ။",
    ctaDonePrefix: "မှတ်ပုံတင်ပြီးပါပြီ —",
    ctaDoneSuffix: "ကို စတင်ပြင်ဆင်ရန် လင့်ခ်ပို့ထားပါသည်။",
    footerLine: "လက်ဖက်ရည်ဆိုင်အတွက် POS။ တစ်လ 40,000 ကျပ်မှ စမည်။",
    footerLinks: [
      { label: "ဈေးနှုန်း", href: "#pricing" },
      { label: "အသုံးပြုပုံ", href: "#how" },
      { label: "တည်ထောင်သူ", href: "#founder" },
      { label: "မေးခွန်းများ", href: "#faq" },
    ],
    footerRights: "© 2026 KhaYin",
    footerTagline: "လက်ဖက်ရည်ဆိုင်အတွက် ဈေးသင့်တဲ့ POS။",
    categories: ["နို့လက်ဖက်ရည်", "သစ်သီးလက်ဖက်ရည်", "ရိုးရိုးလက်ဖက်"] as const,
    iceLevels: ["ရေခဲမပါ", "ရေခဲနည်း", "ပုံမှန်", "ရေခဲပို"] as const,
    toppings: [
      { id: "boba", name: "ပုလဲ", price: 0.6 },
      { id: "crystal", name: "ဂျယ်လီ", price: 0.5 },
      { id: "pudding", name: "ပူတင်း", price: 0.5 },
      { id: "cheese-foam-top", name: "ချိစ်အမြှုပ်", price: 0.8 },
      { id: "aloe", name: "ရှားစောင်း", price: 0.5 },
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
