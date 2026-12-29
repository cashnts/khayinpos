import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

const PLANS = [
  {
    name: "Counter",
    tagline: "One shop. Everything essential.",
    monthly: 19,
    yearly: 15,
    features: ["Sugar, ice & topping modifiers", "Unlimited orders", "Staff PINs included", "Daily sales reports", "1 outlet · 2 registers"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Counter +",
    tagline: "Busy shops. Rush-hour ready.",
    monthly: 29,
    yearly: 24,
    features: [
      "Everything in Counter",
      "Stock alerts",
      "Pickup queue",
      "Best-seller analytics",
      "Same-day support",
    ],
    cta: "Start free",
    featured: true,
  },
  {
    name: "Chain",
    tagline: "3+ outlets. One dashboard.",
    monthly: 15,
    yearly: 12,
    perOutlet: true,
    features: [
      "Everything in Counter +",
      "Menus synced across outlets",
      "Per-outlet reports",
      "Founder-led onboarding",
    ],
    cta: "Talk to the founder",
    featured: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl sm:leading-[1.05]">
            Flat price.
            <br />
            <span className="font-serif-accent font-normal text-primary">No per-order fees.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">30 days free. Then $19/month.</p>
          <div
            className="mt-7 inline-flex items-center rounded-lg border border-border bg-card p-1 shadow-sm"
            role="group"
            aria-label="Billing period"
          >
            {(["Monthly", "Yearly"] as const).map((label) => {
              const isYear = label === "Yearly";
              const on = yearly === isYear;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setYearly(isYear)}
                  className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                    on ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                  {isYear && (
                    <span className={`ml-1.5 font-mono text-[11px] ${on ? "text-emerald-300 dark:text-primary" : "text-primary"}`}>
                      −20%
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 lg:grid-cols-3">
          {PLANS.map((p, i) => {
            const price = yearly ? p.yearly : p.monthly;
            return (
              <Reveal key={p.name} delay={i * 0.08} className="h-full">
                <div
                  className={`relative flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                    p.featured
                      ? "border-primary bg-[#10201a] text-white shadow-xl shadow-primary/10 dark:bg-primary/10 dark:text-foreground"
                      : "border-border bg-card shadow-sm hover:shadow-lg"
                  }`}
                >
                  <h3 className={`text-lg font-bold tracking-tight ${p.featured ? "text-white" : "text-foreground"}`}>
                    {p.name}
                    {p.perOutlet && (
                      <span
                        className={`ml-2 font-mono text-[11px] font-medium ${p.featured ? "text-white/60" : "text-muted-foreground"}`}
                      >
                        per outlet
                      </span>
                    )}
                  </h3>
                  <p className={`mt-1.5 text-sm ${p.featured ? "text-white/70" : "text-muted-foreground"}`}>{p.tagline}</p>
                  <p className="mt-5">
                    <span
                      className={`font-mono text-5xl font-bold tracking-tight ${p.featured ? "text-white" : "text-foreground"}`}
                    >
                      ${price}
                    </span>
                    <span className={`ml-1.5 text-sm ${p.featured ? "text-white/60" : "text-muted-foreground"}`}>
                      /mo{yearly ? ", yearly" : ""}
                    </span>
                  </p>
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {p.features.map((f) => (
                      <li
                        key={f}
                        className={`flex items-start gap-2.5 text-sm ${p.featured ? "text-white/85" : "text-foreground"}`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? "text-emerald-300 dark:text-primary" : "text-primary"}`}
                          strokeWidth={3}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#start"
                    className={`group mt-7 inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition-colors ${
                      p.featured
                        ? "bg-white text-[#10201a] hover:bg-emerald-50 dark:bg-primary dark:text-white"
                        : "bg-primary text-white hover:bg-[#0b6a52]"
                    }`}
                  >
                    {p.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            KhaYin takes <span className="font-semibold text-foreground">0%</span> of your sales.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
