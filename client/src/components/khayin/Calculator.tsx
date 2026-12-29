import { useMemo, useState } from "react";
import { Calculator as CalcIcon, ArrowRight } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { money } from "./data";

const KHAYIN_PER_OUTLET = 19;
const LEGACY_BASE = 89; // subscription + terminal lease, per outlet
const LEGACY_PER_ORDER = 0.004; // platform fee per order, blended estimate

export default function Calculator() {
  const [outlets, setOutlets] = useState(1);
  const [ordersPerDay, setOrdersPerDay] = useState(180);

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
    <section id="calculator" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Savings calculator</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-[2.6rem] sm:leading-[1.1]">
            Run your own numbers. <span className="font-serif-accent text-primary">Keep the difference.</span>
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Drag the sliders to your shop. We compare KhaYin’s flat $19/outlet against a typical legacy POS —
            subscription, terminal lease and per-order fees included.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 grid max-w-5xl overflow-hidden rounded-2xl border border-border bg-white shadow-sm lg:grid-cols-[1fr_380px]">
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2">
                <CalcIcon className="h-5 w-5 text-primary" />
                <h3 className="font-bold text-foreground">Your shop, roughly</h3>
              </div>

              <div className="mt-8">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="outlets" className="text-sm font-semibold text-foreground">
                    Outlets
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
                  className="mt-3 w-full accent-[#0e7a5f]"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-muted-foreground">
                  <span>1 shop</span>
                  <span>10 shops</span>
                </div>
              </div>

              <div className="mt-8">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="orders" className="text-sm font-semibold text-foreground">
                    Orders per outlet, per day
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
                  className="mt-3 w-full accent-[#0e7a5f]"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-muted-foreground">
                  <span>Quiet café · 30</span>
                  <span>Rush-hour mall kiosk · 600</span>
                </div>
              </div>

              <div className="mt-9 space-y-4">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-medium text-muted-foreground">Typical legacy POS</span>
                    <span className="font-mono text-sm font-semibold text-red-600">
                      {money(legacyMo)}/mo · {money(legacyYear)}/yr
                    </span>
                  </div>
                  <div className="mt-1.5 h-3.5 overflow-hidden rounded-full bg-red-100">
                    <div
                      className="h-full rounded-full bg-red-400 transition-all duration-500"
                      style={{ width: `${legacyPct}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-semibold text-foreground">KhaYin</span>
                    <span className="font-mono text-sm font-bold text-primary">
                      {money(khayinMo)}/mo · {money(khayinYear)}/yr
                    </span>
                  </div>
                  <div className="mt-1.5 h-3.5 overflow-hidden rounded-full bg-emerald-100">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-500"
                      style={{ width: `${khayinPct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center bg-[#10201a] p-6 text-white sm:p-8">
              <p className="eyebrow text-emerald-300/80">You keep, per year</p>
              <p className="mt-3 font-mono text-[2.6rem] font-bold leading-none tracking-tight">
                {money(savedYear)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                That’s roughly {money(savedYear / 12)} every month — per-shop money that goes back into beans… er,
                pearls. Or staff wages. Or your next outlet.
              </p>
              <a
                href="#start"
                className="group mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#10201a] transition-colors hover:bg-emerald-50"
              >
                Start saving — free 30 days
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <p className="mt-4 font-mono text-[10px] leading-relaxed text-white/40">
                Estimate only. Legacy figure = $89/outlet subscription + lease + ~0.4¢/order platform fees.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
