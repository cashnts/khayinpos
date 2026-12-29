import { BadgeDollarSign, FileX2, MonitorSmartphone, HandCoins } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { money } from "./data";

const ROWS = [
  { label: "Legacy POS subscription (per outlet)", value: 89 },
  { label: "Terminal lease (2 screens)", value: 59 },
  { label: "Per-order platform fees (est. 300 drinks/day)", value: 47 },
  { label: "“Premium support” add-on", value: 25 },
];

export default function PriceProblem() {
  const legacyTotal = ROWS.reduce((s, r) => s + r.value, 0);
  const khayin = 19;

  return (
    <section className="border-y border-border bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>The problem</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-[2.6rem] sm:leading-[1.1]">
              POS was priced for chains. <span className="font-serif-accent text-primary">Teashops pay for it.</span>
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
              The average small restaurant is quoted $150–$250 a month before it sells a single drink — subscriptions,
              leased terminals, per-order fees, “premium” support. KhaYin was founded in 2026 to drag that number
              back to earth, so a one-counter teashop can afford the same tools as a franchise.
            </p>
            <ul className="mt-7 space-y-4">
              {[
                {
                  icon: HandCoins,
                  title: "One flat price",
                  body: "Unlimited orders, staff logins and updates. We never take a cut of your drinks.",
                },
                {
                  icon: MonitorSmartphone,
                  title: "Your existing tablet",
                  body: "Runs in the browser on hardware you already own. Nothing to lease, nothing to ship back.",
                },
                {
                  icon: FileX2,
                  title: "No contract traps",
                  body: "Month-to-month, cancel in two clicks, export your data anytime. Your menu is yours.",
                },
              ].map((f) => (
                <li key={f.title} className="flex gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <f.icon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-foreground">{f.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{f.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
              <div className="flex items-center gap-2 border-b border-border bg-[#f7f8f3] px-5 py-3.5">
                <BadgeDollarSign className="h-4.5 w-4.5 text-primary" />
                <h3 className="text-sm font-bold text-foreground">What a typical teashop actually pays</h3>
                <span className="ml-auto font-mono text-[11px] text-muted-foreground">per month, 1 outlet</span>
              </div>
              <ul className="divide-y divide-border px-5">
                {ROWS.map((r) => (
                  <li key={r.label} className="flex items-center justify-between gap-4 py-3.5">
                    <span className="text-sm text-muted-foreground">{r.label}</span>
                    <span className="font-mono text-sm font-semibold text-foreground line-through decoration-red-400/70 decoration-2">
                      {money(r.value)}
                    </span>
                  </li>
                ))}
                <li className="flex items-center justify-between gap-4 py-3.5">
                  <span className="text-sm font-medium text-muted-foreground">Typical legacy POS total</span>
                  <span className="font-mono text-base font-bold text-red-600 line-through decoration-red-500 decoration-2">
                    {money(legacyTotal)}
                  </span>
                </li>
              </ul>
              <div className="flex items-center justify-between gap-4 bg-primary px-5 py-4 text-white">
                <div>
                  <p className="text-sm font-bold">KhaYin Counter</p>
                  <p className="text-xs text-white/80">Everything above, included</p>
                </div>
                <p className="font-mono text-2xl font-bold">
                  {money(khayin)}
                  <span className="text-sm font-medium text-white/80">/mo</span>
                </p>
              </div>
              <p className="px-5 py-3 text-center font-mono text-[11px] text-muted-foreground">
                You keep ≈ {money(legacyTotal - khayin)}/month — about {money((legacyTotal - khayin) * 12)} a year,
                per outlet.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
