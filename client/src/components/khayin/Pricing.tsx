import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";

const PLANS = [
  {
    name: "Counter",
    tagline: "For single teashops and cafés getting their first real POS.",
    monthly: 19,
    yearly: 15,
    features: [
      "Full POS with sugar, ice & topping modifiers",
      "Offline mode with automatic sync",
      "Unlimited orders & staff PINs",
      "Daily sales reports",
      "1 outlet · 2 registers",
    ],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Counter +",
    tagline: "For busy shops that live on inventory and rush hours.",
    monthly: 29,
    yearly: 24,
    features: [
      "Everything in Counter",
      "Inventory tracking & low-stock alerts",
      "Order queue with pickup numbers",
      "Best-seller & topping analytics",
      "Priority same-day support",
    ],
    cta: "Start free",
    featured: true,
  },
  {
    name: "Chain",
    tagline: "For 3+ outlets growing without re-platforming.",
    monthly: 15,
    yearly: 12,
    perOutlet: true,
    features: [
      "Everything in Counter +",
      "Multi-outlet dashboard & menu sync",
      "Per-outlet pricing and reports",
      "Founder-led onboarding visits",
      "Direct line — no ticket queue",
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
          <Eyebrow>Pricing</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-[2.6rem] sm:leading-[1.1]">
            Flat price. <span className="font-serif-accent text-primary">No per-order fees, ever.</span>
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Every plan includes unlimited orders, staff accounts and offline mode. 30 days free — no card required.
          </p>
          <div className="mt-7 inline-flex items-center rounded-full border border-border bg-white p-1 shadow-sm" role="group" aria-label="Billing period">
            {(["Monthly", "Yearly"] as const).map((label) => {
              const isYear = label === "Yearly";
              const on = yearly === isYear;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setYearly(isYear)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    on ? "bg-foreground text-white" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                  {isYear && <span className={`ml-1.5 font-mono text-[11px] ${on ? "text-emerald-300" : "text-primary"}`}>−20%</span>}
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
                      ? "border-primary bg-[#10201a] text-white shadow-xl shadow-primary/10"
                      : "border-border bg-white shadow-sm hover:shadow-lg"
                  }`}
                >
                  {p.featured && (
                    <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wide text-white">
                      Most teashops pick this
                    </span>
                  )}
                  <h3 className={`text-lg font-bold tracking-tight ${p.featured ? "text-white" : "text-foreground"}`}>
                    {p.name}
                    {p.perOutlet && (
                      <span className={`ml-2 font-mono text-[11px] font-medium ${p.featured ? "text-white/60" : "text-muted-foreground"}`}>
                        per outlet
                      </span>
                    )}
                  </h3>
                  <p className={`mt-1.5 text-sm leading-relaxed ${p.featured ? "text-white/70" : "text-muted-foreground"}`}>
                    {p.tagline}
                  </p>
                  <p className="mt-5">
                    <span className={`font-mono text-4xl font-bold tracking-tight ${p.featured ? "text-white" : "text-foreground"}`}>
                      ${price}
                    </span>
                    <span className={`ml-1.5 text-sm ${p.featured ? "text-white/60" : "text-muted-foreground"}`}>
                      /mo{yearly ? ", billed yearly" : ", billed monthly"}
                    </span>
                  </p>
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {p.features.map((f) => (
                      <li key={f} className={`flex items-start gap-2.5 text-sm ${p.featured ? "text-white/85" : "text-foreground"}`}>
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? "text-emerald-300" : "text-primary"}`}
                          strokeWidth={3}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#start"
                    className={`group mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                      p.featured
                        ? "bg-white text-[#10201a] hover:bg-emerald-50"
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
            Card processing at your provider’s standard rate — KhaYin takes{" "}
            <span className="font-semibold text-foreground">0%</span> of your sales. Cancel anytime, export everything.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
