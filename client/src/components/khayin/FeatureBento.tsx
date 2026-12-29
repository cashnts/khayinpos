import {
  Zap,
  WifiOff,
  Boxes,
  BarChart3,
  Store,
  Users,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";

function Card({
  icon: Icon,
  title,
  body,
  children,
  className = "",
}: {
  icon: typeof Zap;
  title: string;
  body: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`group flex flex-col overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${className}`}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 text-[17px] font-bold tracking-tight text-foreground">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
      {children}
    </div>
  );
}

export default function FeatureBento() {
  return (
    <section id="features" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Built for the counter</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-[2.6rem] sm:leading-[1.1]">
            Everything a teashop needs. <span className="font-serif-accent text-primary">Nothing it doesn’t.</span>
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Generic POS software makes you bend your menu to fit its screens. KhaYin starts from how a drink is
            actually ordered — then stays out of the way.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <Card
              icon={Zap}
              title="Two-tap ordering with real modifiers"
              body="Sugar 0–100%, ice levels, extra pearls, half-and-half — the exact options your customers ask for, one tap deep instead of five screens down."
              className="h-full"
            >
              <div className="mt-5 flex flex-wrap gap-2">
                {["Sugar 30%", "Less ice", "+ Boba", "+ Cheese foam", "Large"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-border bg-background px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-colors group-hover:border-primary/30"
                  >
                    {chip}
                  </span>
                ))}
                <span className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 font-mono text-xs font-semibold text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} /> Added in 1.8s
                </span>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card
              icon={WifiOff}
              title="Offline mode that just works"
              body="Internet drops mid-rush? KhaYin keeps ringing and syncs every order when you're back. No frozen screen, no lost sales."
              className="h-full"
            >
              <p className="mt-auto pt-5 font-mono text-[11px] text-muted-foreground">
                <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-amber-500 align-middle" />
                Last outage survived: 47 minutes, 0 orders lost
              </p>
            </Card>
          </Reveal>

          <Reveal>
            <Card
              icon={Boxes}
              title="Inventory for what actually runs out"
              body="Pearls, milk, tea leaves, cups — KhaYin counts down stock as you sell and warns you before the Saturday rush empties the boba pot."
              className="h-full"
            >
              <div className="mt-4 space-y-2">
                {[
                  { name: "Boba pearls", pct: 34, warn: true },
                  { name: "Fresh milk", pct: 62, warn: false },
                  { name: "Jasmine tea", pct: 81, warn: false },
                ].map((s) => (
                  <div key={s.name}>
                    <div className="flex justify-between font-mono text-[11px]">
                      <span className="text-muted-foreground">{s.name}</span>
                      <span className={s.warn ? "font-semibold text-amber-700" : "text-foreground"}>
                        {s.pct}%{s.warn ? " — reorder" : ""}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full ${s.warn ? "bg-amber-500" : "bg-primary"}`}
                        style={{ width: `${s.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card
              icon={BarChart3}
              title="Reports you’ll actually open"
              body="Best sellers by hour, topping attach rates, average ticket — plain-English numbers, not a spreadsheet export you’ll never read."
              className="h-full"
            >
              <div className="mt-4 flex items-end gap-1.5" aria-hidden>
                {[38, 52, 44, 66, 58, 82, 74, 95].map((h, i) => (
                  <div
                    key={i}
                    className={`w-full rounded-t-md ${i === 7 ? "bg-primary" : "bg-primary/25"}`}
                    style={{ height: `${h * 0.55}px` }}
                  />
                ))}
              </div>
              <p className="mt-2 font-mono text-[11px] text-muted-foreground">Sales by hour — Saturday peak 2–4pm</p>
            </Card>
          </Reveal>

          <Reveal delay={0.16}>
            <Card
              icon={Store}
              title="Every outlet, one dashboard"
              body="Open a second shop without re-learning anything. Menus, prices and reports stay in sync across counters — from your phone, anywhere."
              className="h-full"
            >
              <a
                href="#pricing"
                className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-primary hover:underline"
              >
                See multi-outlet pricing <ArrowUpRight className="h-4 w-4" />
              </a>
            </Card>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-[#10201a] p-6 text-white sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <Users className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-bold">Staff accounts included, free</h3>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-white/70">
                  PIN logins per cashier, shift reports, and void permissions — on every plan. Most POS vendors charge
                  per seat. We think that’s backwards.
                </p>
              </div>
            </div>
            <a
              href="#start"
              className="shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#10201a] transition-colors hover:bg-emerald-50"
            >
              Try it free
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
