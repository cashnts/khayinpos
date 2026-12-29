import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ClipboardList, Rocket, TrendingUp, Check } from "lucide-react";
import { Reveal, useMiddleBand } from "./Reveal";
import { useLang, type MenuRow, type OrderRow, type StatRow, type WorkflowTab } from "./i18n";

const ICONS = { setup: ClipboardList, sell: Rocket, grow: TrendingUp } as const;

const isMenuRow = (r: MenuRow | OrderRow): r is MenuRow => "name" in r;
const isOrderRow = (r: MenuRow | OrderRow): r is OrderRow => "no" in r;

export default function WorkflowTabs() {
  const { t, lang, money } = useLang();
  const [active, setActive] = useState<string>("setup");
  const tabs = t.wfTabs as WorkflowTab[];
  const tab = tabs.find((x) => x.id === active) ?? tabs[0];
  const contentRef = useRef<HTMLDivElement>(null);
  const chartsInView = useMiddleBand(contentRef);

  const visual = (() => {
    const menuRows = (tab.rows ?? []).filter(isMenuRow);
    const orderRows = (tab.rows ?? []).filter(isOrderRow);
    const stats = (tab.stats ?? []) as StatRow[];
    if (tab.id === "setup" && menuRows.length > 0) {
      return (
        <div className="space-y-2.5">
          {menuRows.map((r) => (
            <div key={r.name} className="flex items-start justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-foreground">{r.name}</p>
                <p className="text-[11px] leading-relaxed text-muted-foreground">{r.meta}</p>
              </div>
              <span className="shrink-0 font-mono text-sm font-semibold text-foreground">{money(r.price)}</span>
            </div>
          ))}
          <p className="flex items-center gap-1.5 pt-1 font-mono text-[11px] text-primary">
            <Check className="h-3.5 w-3.5" strokeWidth={3} /> {tab.foot}
          </p>
        </div>
      );
    }
    if (tab.id === "sell" && orderRows.length > 0) {
      return (
        <div className="space-y-2.5">
          {orderRows.map((r) => (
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
            <Check className="h-3.5 w-3.5" strokeWidth={3} /> {tab.foot}
          </p>
        </div>
      );
    }
    if (tab.id === "grow" && stats.length > 0) {
      return (
        <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card px-3.5 py-3">
              <p className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground">{s.label}</p>
              <p className="mt-1 text-lg font-bold tracking-tight text-foreground">
                {s.valueUsd != null ? money(s.valueUsd) : s.valueText}
              </p>
              <p className="font-mono text-[11px] font-semibold text-primary">{s.delta}</p>
            </div>
          ))}
          <div
            className="flex h-[68px] items-end gap-1.5 rounded-xl border border-border bg-card px-4 pb-3 pt-4 min-[420px]:col-span-3"
            aria-hidden
          >
            {[30, 45, 38, 60, 52, 78, 70, 92, 84, 100].map((h, i) => (
              <motion.div
                key={i}
                className={`w-full origin-bottom rounded-t-md ${i >= 8 ? "bg-primary" : "bg-primary/25"}`}
                style={{ height: `${h}%` }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: chartsInView ? 1 : 0 }}
                transition={{ duration: 0.7, delay: chartsInView ? i * 0.05 : 0, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </div>
        </div>
      );
    }
    return null;
  })();

  return (
    <section id="how" className="scroll-mt-24 border-y border-border bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal variant="header" className="mx-auto max-w-2xl text-center">
          <h2 className={`text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl sm:leading-[1.05] ${lang === "my" ? "!leading-[1.55]" : ""} ${lang === "my" ? "text-balance" : ""}`}>
            {t.wfTitle1}
            <br />
            <span className={lang === "my" ? "font-normal text-primary" : "font-serif-accent font-normal text-primary"}>{t.wfTitle2}</span>
          </h2>
        </Reveal>

        <div ref={contentRef}>
          <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="How it works">
            {t.wfTabs.map((x) => {
              const Icon = ICONS[x.id as keyof typeof ICONS];
              return (
                <button
                  key={x.id}
                  type="button"
                  role="tab"
                  aria-selected={active === x.id}
                  onClick={() => setActive(x.id)}
                  className={`relative inline-flex items-center gap-2 rounded-lg px-4.5 py-2.5 text-sm font-semibold transition-colors ${
                    active === x.id
                      ? "text-background"
                      : "border border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                  }`}
                >
                  {active === x.id && (
                    <motion.span
                      layoutId="workflow-tab-pill"
                      className="absolute inset-0 rounded-lg bg-foreground shadow-sm"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{x.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id + lang}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-8 grid max-w-5xl items-center gap-6 rounded-2xl border border-border bg-background p-4 sm:gap-8 sm:p-8 lg:grid-cols-2"
              role="tabpanel"
            >
              <div>
                <h3 className={`text-3xl font-extrabold tracking-tight text-foreground ${lang === "my" ? "text-balance !leading-[1.5]" : ""}`}>{tab.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{tab.body}</p>
                <ul className="mt-5 space-y-2.5">
                  {tab.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-foreground">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-primary/10 text-primary">
                        <Check className="h-3 w-3" strokeWidth={3.5} />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-muted/60 p-3 sm:p-4">{visual}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
