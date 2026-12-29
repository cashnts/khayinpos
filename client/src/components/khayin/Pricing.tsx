import { useRef, useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { useInView } from "framer-motion";
import { Reveal } from "./Reveal";
import DigitRoll from "./DigitRoll";
import { useLang } from "./i18n";

const FEATURED = [false, true, false];

export default function Pricing() {
  const { t, lang, money, currency, setCurrency } = useLang();
  const [yearly, setYearly] = useState(true);
  // Prices roll digit-by-digit only once the pricing section is on screen.
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.2 });

  return (
    <section id="pricing" ref={sectionRef} className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className={`text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl sm:leading-[1.05] ${lang === "my" ? "!leading-[1.55]" : ""} ${lang === "my" ? "text-balance" : ""}`}>
            {t.pricingTitle1}
            <br />
            <span className={lang === "my" ? "font-normal text-primary" : "font-serif-accent font-normal text-primary"}>{t.pricingTitle2}</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">{t.pricingSub}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            <div
              className="inline-flex items-center rounded-lg border border-border bg-card p-1 shadow-sm"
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
                    {isYear ? t.pricingYearly : t.pricingMonthly}
                    {isYear && (
                      <span className={`ml-1.5 font-mono text-[11px] ${on ? "text-emerald-300 dark:text-primary" : "text-primary"}`}>
                        −20%
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <div
              className="inline-flex items-center rounded-lg border border-border bg-card p-1 shadow-sm"
              role="group"
              aria-label="Currency"
            >
              {(["MMK", "USD"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={currency === c}
                  onClick={() => setCurrency(c)}
                  className={`rounded-md px-3.5 py-2 font-mono text-[13px] font-semibold transition-colors ${
                    currency === c ? "bg-primary text-white dark:text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {c === "MMK" ? "Ks" : "$"}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 lg:grid-cols-3">
          {t.pricingPlans.map((plan, i) => {
            const price = yearly ? plan.yearly : plan.monthly;
            const featured = FEATURED[i];
            const perOutlet = i === 2;
            return (
              <Reveal key={plan.name} delay={i * 0.07} className="h-full">
                <div
                  className={`relative flex h-full flex-col rounded-2xl border p-6 ${
                    featured
                      ? "border-primary bg-[#10201a] text-white dark:text-primary-foreground dark:bg-primary/10 dark:text-foreground"
                      : "border-border bg-card"
                  }`}
                >
                  <h3 className={`text-lg font-bold tracking-tight ${featured ? "text-white dark:text-foreground" : "text-foreground"}`}>
                    {plan.name}
                    {perOutlet && (
                      <span
                        className={`ml-2 font-mono text-[11px] font-medium ${featured ? "text-white/60 dark:text-muted-foreground" : "text-muted-foreground"}`}
                      >
                        {t.pricingPerOutlet}
                      </span>
                    )}
                  </h3>
                  <p className={`mt-1.5 text-sm ${featured ? "text-white/70 dark:text-muted-foreground" : "text-muted-foreground"}`}>{plan.tagline}</p>
                  <p className="mt-5">
                    <span
                      className={`font-mono text-4xl font-bold tracking-tight sm:text-5xl ${featured ? "text-white dark:text-foreground" : "text-foreground"}`}
                    >
                      <DigitRoll value={money(price)} active={inView} />
                    </span>
                    <span className={`ml-1.5 whitespace-nowrap text-sm ${featured ? "text-white/60 dark:text-muted-foreground" : "text-muted-foreground"}`}>
                      {t.pricingMo}{yearly ? t.pricingYearlySuffix : ""}
                    </span>
                  </p>
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className={`flex items-start gap-2.5 text-sm ${featured ? "text-white/85 dark:text-foreground" : "text-foreground"}`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${featured ? "text-emerald-300 dark:text-primary" : "text-primary"}`}
                          strokeWidth={3}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#start"
                    className={`group mt-7 inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition-colors ${
                      featured
                        ? "bg-white text-[#10201a] hover:bg-emerald-50 dark:bg-primary dark:text-primary-foreground"
                        : "bg-primary text-white dark:text-primary-foreground hover:bg-[#0b6a52] dark:hover:bg-[#5eead4]"
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            {t.pricingFoot} <span className="font-semibold text-foreground">{t.pricingFootBold}</span> {t.pricingFootEnd}
          </p>
          <p className="mt-3 text-center font-mono text-[11px] leading-relaxed text-muted-foreground/80">
            {t.pricingRateNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
