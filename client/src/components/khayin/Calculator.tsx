import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { Reveal } from "./Reveal";
import { useLang } from "./i18n";

const KHAYIN_PER_OUTLET = 19;
const LEGACY_BASE = 148; // subscription + terminal lease, per outlet
const LEGACY_PER_ORDER = 0.004; // platform fee per order, blended estimate


function AnimatedMoney({ value, fmt, active }: { value: number; fmt: (usd: number) => string; active: boolean }) {
  const spring = useSpring(value, { stiffness: 90, damping: 20 });
  const display = useTransform(spring, (v) => fmt(Math.round(v)));
  useEffect(() => {
    // Hold still off-screen; spring to the real number only while visible.
    if (active) spring.set(value);
  }, [value, spring, active]);
  return <motion.span>{display}</motion.span>;
}

export default function Calculator() {
  const { t, lang, money } = useLang();
  const [outlets, setOutlets] = useState(1);
  const [ordersPerDay, setOrdersPerDay] = useState(180);
  // Comparison bars + the big number only animate while on screen.
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.25 });

  const { khayinYear, legacyYear, savedYear, khayinMo, legacyMo } = useMemo(() => {
    const monthlyOrders = ordersPerDay * 30;
    const khayinMo = KHAYIN_PER_OUTLET * outlets;
    const legacyMo = outlets * LEGACY_BASE + monthlyOrders * LEGACY_PER_ORDER * outlets;
    return {
      khayinYear: khayinMo * 12,
      legacyYear: legacyMo * 12,
      savedYear: (legacyMo - khayinMo) * 12,
      khayinMo,
      legacyMo,
    };
  }, [outlets, ordersPerDay]);

  const legacyPct = Math.min(100, (legacyMo / Math.max(legacyMo, khayinMo)) * 100);
  const khayinPct = Math.max(6, (khayinMo / legacyMo) * 100);

  return (
    <section id="calculator" ref={sectionRef} className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className={`text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl sm:leading-[1.05] ${lang === "my" ? "!leading-[1.55]" : ""} ${lang === "my" ? "text-balance" : ""}`}>
            {t.calcTitle1}
            <br />
            <span className={lang === "my" ? "font-normal text-primary" : "font-serif-accent font-normal text-primary"}>{t.calcTitle2}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mx-auto mt-12 grid max-w-5xl overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-[1fr_380px]">
            <div className="p-6 sm:p-8">
              <div className="mt-2">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="outlets" className="text-sm font-semibold text-foreground">
                    {t.calcOutlets}
                  </label>
                  <span className="font-mono text-lg font-bold text-foreground">{outlets}</span>
                </div>
                <input
                  id="outlets"
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={outlets}
                  onChange={(e) => setOutlets(Number(e.target.value))}
                  className="mt-3 w-full accent-primary"
                />
              </div>

              <div className="mt-8">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="orders" className="text-sm font-semibold text-foreground">
                    {t.calcOrders}
                  </label>
                  <span className="font-mono text-lg font-bold text-foreground">{ordersPerDay}</span>
                </div>
                <input
                  id="orders"
                  type="range"
                  min={30}
                  max={600}
                  step={10}
                  value={ordersPerDay}
                  onChange={(e) => setOrdersPerDay(Number(e.target.value))}
                  className="mt-3 w-full accent-primary"
                />
              </div>

              <div className="mt-9 space-y-4">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="text-sm font-medium text-muted-foreground">{t.calcLegacy}</span>
                    <span className="font-mono text-sm font-semibold text-red-600 dark:text-red-400">
                      {money(legacyMo)}{t.calcMo} · {money(legacyYear)}{t.calcYr}
                    </span>
                  </div>
                  <div className="mt-1.5 h-3.5 overflow-hidden rounded bg-red-500/10">
                    <div
                      className="h-full rounded bg-red-400 transition-all duration-500"
                      style={{ width: inView ? `${legacyPct}%` : "0%" }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="text-sm font-semibold text-foreground">KhaYin</span>
                    <span className="font-mono text-sm font-bold text-primary">
                      {money(khayinMo)}{t.calcMo} · {money(khayinYear)}{t.calcYr}
                    </span>
                  </div>
                  <div className="mt-1.5 h-3.5 overflow-hidden rounded bg-primary/10">
                    <div
                      className="h-full rounded bg-primary transition-all duration-500"
                      style={{ width: inView ? `${khayinPct}%` : "0%" }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center bg-[#10201a] p-6 text-white dark:bg-muted/40 sm:p-8">
              <p className="text-sm font-semibold text-emerald-300/90">{t.calcKeepYear}</p>
              <p className="mt-3 font-mono text-[2.15rem] font-bold leading-[1.15] tracking-tight sm:text-[2.6rem]">
                <AnimatedMoney value={savedYear} fmt={money} active={inView} />
              </p>
              <p className="mt-3 text-sm text-white/70">{t.calcBack}</p>
              <a
                href="#start"
                className="group mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#10201a] transition-colors hover:bg-emerald-50"
              >
                {t.calcCta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <p className="mt-4 font-mono text-[10px] text-white/40">
                {t.calcNote}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
