import { BadgeDollarSign, HandCoins, MonitorSmartphone, FileX2 } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { money } from "./data";

const ROWS = [
  { label: "Legacy POS subscription", value: 89 },
  { label: "Terminal lease", value: 59 },
  { label: "Per-order platform fees", value: 47 },
  { label: "“Premium support” add-on", value: 25 },
];

export default function PriceProblem() {
  const legacyTotal = ROWS.reduce((s, r) => s + r.value, 0);

  return (
    <section className="border-y border-border bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>The problem</Eyebrow>
            <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl sm:leading-[1.05]">
              Priced for chains.
              <br />
              <span className="font-serif-accent font-normal text-primary">Paid by teashops.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-snug text-muted-foreground">
              Legacy POS runs $150–$250/month before your first drink. KhaYin exists to end that.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                { icon: HandCoins, title: "One flat price", body: "Unlimited orders. No cut of your sales." },
                { icon: MonitorSmartphone, title: "Your own tablet", body: "Runs in the browser. Nothing to lease." },
                { icon: FileX2, title: "No lock-in", body: "Export your menu and data anytime." },
              ].map((f) => (
                <li key={f.title} className="flex gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <f.icon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-foreground">{f.title}</h3>
                    <p className="text-sm text-muted-foreground">{f.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
              <div className="flex items-center gap-2 border-b border-border bg-[#f7f8f3] px-5 py-3.5">
                <BadgeDollarSign className="h-4.5 w-4.5 text-primary" />
                <h3 className="text-sm font-bold text-foreground">What a teashop actually pays</h3>
                <span className="ml-auto font-mono text-[11px] text-muted-foreground">/month · 1 outlet</span>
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
                  <span className="text-sm font-medium text-muted-foreground">Legacy POS total</span>
                  <span className="font-mono text-base font-bold text-red-600 line-through decoration-red-500 decoration-2">
                    {money(legacyTotal)}
                  </span>
                </li>
              </ul>
              <div className="flex items-center justify-between gap-4 bg-primary px-5 py-4 text-white">
                <p className="text-sm font-bold">KhaYin</p>
                <p className="font-mono text-2xl font-bold">
                  $19<span className="text-sm font-medium text-white/80">/mo</span>
                </p>
              </div>
              <p className="px-5 py-3 text-center font-mono text-[11px] text-muted-foreground">
                You keep ≈ {money(legacyTotal - 19)}/month.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
