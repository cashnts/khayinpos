import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ClipboardList, Rocket, TrendingUp, Check } from "lucide-react";
import { Reveal } from "./Reveal";
import { useLang } from "./i18n";

const ICONS = { setup: ClipboardList, sell: Rocket, grow: TrendingUp } as const;

export default function WorkflowTabs() {
  const { t, lang, money } = useLang();
  const [active, setActive] = useState<string>("setup");
  const tab = t.wfTabs.find((x) => x.id === active) ?? t.wfTabs[0];
  // Chart bars only animate while the workflow section is on screen.
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.2 });

  const visual = (() => {
    if (tab.id === "setup" && "rows" in tab) {
      return (
        <div className="space-y-2.5">
          {tab.rows.map((r) => (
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
    if (tab.id === "sell" && "rows" in tab) {
      return (
        <div className="space-y-2.5">
          {tab.rows.map((r) => (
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
    if ("stats" in tab) {
      return (
        <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-3">
          {tab.stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card px-3.5 py-3">
              <p className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground">{s.label}</p>
              <p className="mt-1 text-lg font-bold tracking-tight text-foreground">
                {s.valueUsd != null ? money(s.valueUsd) : s.valueText}
              </p>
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
                initial={false}
                animate={{ height: inView ? h * 0.5 : 0 }}
                transition={{ duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </div>
        </div>
      );
    }
    return null;
  })();

  return (
    <section id="how" ref={sectionRef} className="scroll-mt-24 border-y border-border bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className={`text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl sm:leading-[1.05] ${lang === "my" ? "!leading-[1.55]" : ""} ${lang === "my" ? "text-balance" : ""}`}>
            {t.wfTitle1}
            <br />
            <span className={lang === "my" ? "font-normal text-primary" : "font-serif-accent font-normal text-primary"}>{t.wfTitle2}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.06}>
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
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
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
        </Reveal>
      </div>
    </section>
  );
}
