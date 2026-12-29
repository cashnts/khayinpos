import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ClipboardList, Rocket, TrendingUp, Check } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";

const TABS = [
  {
    id: "setup",
    icon: ClipboardList,
    label: "1 · Set up your menu",
    title: "Your menu, live in minutes",
    body: "Add drinks, sizes, sugar and ice levels, and toppings once. KhaYin lays them out the way your counter already works — big touch targets, modifiers one tap away.",
    points: ["Import from your current POS or a spreadsheet", "Toppings with their own prices, built in", "Works on the tablet you already own"],
    visual: (
      <div className="space-y-2.5">
        {[
          { name: "Classic Milk Tea", meta: "Sugar · Ice · 6 toppings", price: "$4.90" },
          { name: "Brown Sugar Boba", meta: "Sugar · Ice · 6 toppings", price: "$5.90" },
          { name: "Passion Fruit Tea", meta: "Sugar · Ice · 6 toppings", price: "$5.20" },
        ].map((r) => (
          <div key={r.name} className="flex items-center justify-between rounded-xl border border-border bg-white px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-foreground">{r.name}</p>
              <p className="font-mono text-[11px] text-muted-foreground">{r.meta}</p>
            </div>
            <span className="font-mono text-sm font-semibold text-foreground">{r.price}</span>
          </div>
        ))}
        <p className="flex items-center gap-1.5 pt-1 font-mono text-[11px] text-primary">
          <Check className="h-3.5 w-3.5" strokeWidth={3} /> Menu published to Counter 1
        </p>
      </div>
    ),
  },
  {
    id: "sell",
    icon: Rocket,
    label: "2 · Sell from day one",
    title: "Ringing orders before lunch",
    body: "Cashiers learn KhaYin in one shift because it mirrors the real conversation: drink, sugar, ice, toppings, done. Queue numbers print automatically so pickups stay calm.",
    points: ["Order queue with pickup numbers", "Card, cash and tap-to-pay supported", "Offline mode keeps you selling through outages"],
    visual: (
      <div className="space-y-2.5">
        {[
          { no: "#1048", item: "Brown Sugar Boba · 50% sugar · less ice", status: "Ready", tone: "bg-emerald-100 text-emerald-800" },
          { no: "#1049", item: "Taro Milk Tea · 30% sugar · no ice · +pudding", status: "Making", tone: "bg-amber-100 text-amber-800" },
          { no: "#1050", item: "Mango Green Tea · 70% sugar · regular ice", status: "Queued", tone: "bg-stone-200 text-stone-700" },
        ].map((r) => (
          <div key={r.no} className="flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3">
            <span className="font-mono text-sm font-bold text-foreground">{r.no}</span>
            <span className="flex-1 truncate text-[13px] text-muted-foreground">{r.item}</span>
            <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${r.tone}`}>{r.status}</span>
          </div>
        ))}
        <p className="flex items-center gap-1.5 pt-1 font-mono text-[11px] text-primary">
          <Check className="h-3.5 w-3.5" strokeWidth={3} /> Avg. order time: 6 seconds
        </p>
      </div>
    ),
  },
  {
    id: "grow",
    icon: TrendingUp,
    label: "3 · Grow with the numbers",
    title: "Know your shop, grow your shop",
    body: "See which drinks carry your margins, when the rush really hits, and which toppings actually sell — then open outlet two with the same playbook, already in the system.",
    points: ["Hourly sales and best-seller reports", "Low-stock alerts for pearls, milk and leaves", "Multi-outlet dashboard from day one"],
    visual: (
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { label: "Today's sales", value: "$1,284", delta: "+12%" },
          { label: "Avg. ticket", value: "$8.40", delta: "+4%" },
          { label: "Orders", value: "153", delta: "+9%" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-white px-3.5 py-3">
            <p className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground">{s.label}</p>
            <p className="mt-1 text-lg font-bold tracking-tight text-foreground">{s.value}</p>
            <p className="font-mono text-[11px] font-semibold text-primary">{s.delta} vs last week</p>
          </div>
        ))}
        <div className="col-span-3 flex items-end gap-1.5 rounded-xl border border-border bg-white px-4 pb-3 pt-4" aria-hidden>
          {[30, 45, 38, 60, 52, 78, 70, 92, 84, 100].map((h, i) => (
            <div key={i} className={`w-full rounded-t-md ${i >= 8 ? "bg-primary" : "bg-primary/25"}`} style={{ height: `${h * 0.5}px` }} />
          ))}
        </div>
      </div>
    ),
  },
] as const;

export default function WorkflowTabs() {
  const [active, setActive] = useState<(typeof TABS)[number]["id"]>("setup");
  const tab = TABS.find((t) => t.id === active) ?? TABS[0];

  return (
    <section id="how" className="scroll-mt-24 border-y border-border bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-[2.6rem] sm:leading-[1.1]">
            From sign-up to first order, <span className="font-serif-accent text-primary">in an afternoon.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="How KhaYin works">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active === t.id}
                onClick={() => setActive(t.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4.5 py-2.5 text-sm font-semibold transition-all ${
                  active === t.id
                    ? "bg-foreground text-white shadow-sm"
                    : "border border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                }`}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="mx-auto mt-8 grid max-w-5xl items-center gap-8 rounded-2xl border border-border bg-background p-6 sm:p-8 lg:grid-cols-2"
              role="tabpanel"
            >
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-foreground">{tab.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{tab.body}</p>
                <ul className="mt-5 space-y-2.5">
                  {tab.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-foreground">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Check className="h-3 w-3" strokeWidth={3.5} />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-[#f2f4ec] p-4">{tab.visual}</div>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
