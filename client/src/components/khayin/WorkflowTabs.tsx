import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ClipboardList, Rocket, TrendingUp, Check } from "lucide-react";
import { Reveal } from "./Reveal";

const TABS = [
  {
    id: "setup",
    icon: ClipboardList,
    label: "1 · Set up",
    title: "Your menu, live in minutes.",
    body: "Drinks, sizes, sugar, ice, toppings. Done once.",
    points: ["Import from your old POS", "Works on your own tablet"],
    visual: (
      <div className="space-y-2.5">
        {[
          { name: "Classic Milk Tea", meta: "Sugar · Ice · 6 toppings", price: "$4.90" },
          { name: "Brown Sugar Boba", meta: "Sugar · Ice · 6 toppings", price: "$5.90" },
          { name: "Passion Fruit Tea", meta: "Sugar · Ice · 6 toppings", price: "$5.20" },
        ].map((r) => (
          <div key={r.name} className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-foreground">{r.name}</p>
              <p className="font-mono text-[11px] text-muted-foreground">{r.meta}</p>
            </div>
            <span className="font-mono text-sm font-semibold text-foreground">{r.price}</span>
          </div>
        ))}
        <p className="flex items-center gap-1.5 pt-1 font-mono text-[11px] text-primary">
          <Check className="h-3.5 w-3.5" strokeWidth={3} /> Live on Counter 1
        </p>
      </div>
    ),
  },
  {
    id: "sell",
    icon: Rocket,
    label: "2 · Sell",
    title: "Ringing orders before lunch.",
    body: "Drink, sugar, ice, toppings. Six seconds.",
    points: ["Pickup queue with numbers", "Staff learn it in one shift"],
    visual: (
      <div className="space-y-2.5">
        {[
          { no: "#1048", item: "Brown Sugar Boba · 50% · less ice", status: "Ready", tone: "bg-emerald-100 text-emerald-800" },
          { no: "#1049", item: "Taro Milk Tea · 30% · no ice · +pudding", status: "Making", tone: "bg-amber-100 text-amber-800" },
          { no: "#1050", item: "Mango Green Tea · 70% · regular ice", status: "Queued", tone: "bg-muted text-muted-foreground" },
        ].map((r) => (
          <div
            key={r.no}
            className="flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-xl border border-border bg-card px-4 py-3"
          >
            <span className="font-mono text-sm font-bold text-foreground">{r.no}</span>
            <span className="min-w-0 flex-1 basis-full text-[13px] text-muted-foreground sm:basis-auto sm:truncate">
              {r.item}
            </span>
            <span className={`ml-auto rounded px-2 py-1 font-mono text-[11px] font-bold sm:ml-0 ${r.tone}`}>
              {r.status}
            </span>
          </div>
        ))}
        <p className="flex items-center gap-1.5 pt-1 font-mono text-[11px] text-primary">
          <Check className="h-3.5 w-3.5" strokeWidth={3} /> Avg. order: 6 seconds
        </p>
      </div>
    ),
  },
  {
    id: "grow",
    icon: TrendingUp,
    label: "3 · Grow",
    title: "Know your shop.",
    body: "Best sellers, rush hours, low stock — at a glance.",
    points: ["Hourly sales reports", "Multi-outlet dashboard"],
    visual: (
      <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-3">
        {[
          { label: "Today", value: "$1,284", delta: "+12%" },
          { label: "Avg. ticket", value: "$8.40", delta: "+4%" },
          { label: "Orders", value: "153", delta: "+9%" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card px-3.5 py-3">
            <p className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground">{s.label}</p>
            <p className="mt-1 text-lg font-bold tracking-tight text-foreground">{s.value}</p>
            <p className="font-mono text-[11px] font-semibold text-primary">{s.delta}</p>
          </div>
        ))}
        <div
          className="flex items-end gap-1.5 rounded-xl border border-border bg-card px-4 pb-3 pt-4 min-[420px]:col-span-3"
          aria-hidden
        >
          {[30, 45, 38, 60, 52, 78, 70, 92, 84, 100].map((h, i) => (
            <motion.div
              key={i}
              className={`w-full rounded-t-md ${i >= 8 ? "bg-primary" : "bg-primary/25"}`}
              initial={{ height: 0 }}
              animate={{ height: h * 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
            />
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
    <section id="how" className="scroll-mt-24 border-y border-border bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl sm:leading-[1.05]">
            Live by afternoon.
            <br />
            <span className="font-serif-accent font-normal text-primary">Selling by lunch.</span>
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
                className={`relative inline-flex items-center gap-2 rounded-lg px-4.5 py-2.5 text-sm font-semibold transition-colors ${
                  active === t.id
                    ? "text-background"
                    : "border border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                }`}
              >
                {active === t.id && (
                  <motion.span
                    layoutId="workflow-tab-pill"
                    className="absolute inset-0 rounded-lg bg-foreground shadow-sm"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <t.icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10">{t.label}</span>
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
              className="mx-auto mt-8 grid max-w-5xl items-center gap-6 rounded-2xl border border-border bg-background p-4 sm:gap-8 sm:p-8 lg:grid-cols-2"
              role="tabpanel"
            >
              <div>
                <h3 className="text-3xl font-extrabold tracking-tight text-foreground">{tab.title}</h3>
                <p className="mt-3 text-lg leading-snug text-muted-foreground">{tab.body}</p>
                <ul className="mt-5 space-y-2.5">
                  {tab.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-foreground">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-primary/10 text-primary">
                        <Check className="h-3 w-3" strokeWidth={3.5} />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-muted/60 p-3 sm:p-4">{tab.visual}</div>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
