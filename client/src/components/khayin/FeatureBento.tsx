import { Zap, Boxes, BarChart3, Store, Users, ArrowUpRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { useLang } from "./i18n";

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
      className={`group flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${className}`}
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
  const { t, lang } = useLang();
  return (
    <section id="features" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className={`text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl sm:leading-[1.05] ${lang === "my" ? "!leading-[1.55]" : ""} ${lang === "my" ? "text-balance" : ""}`}>
            {t.fbTitle1}
            <br />
            <span className={lang === "my" ? "font-normal text-primary" : "font-serif-accent font-normal text-primary"}>{t.fbTitle2}</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <Card
              icon={Zap}
              title={t.fb1t}
              body={t.fb1b}
              className="h-full"
            >
              <div className="mt-5 flex flex-wrap gap-2">
                {t.fbChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-colors group-hover:border-primary/30"
                  >
                    {chip}
                  </span>
                ))}
                <span className="inline-flex items-center gap-1 rounded-md bg-primary px-3 py-1.5 font-mono text-xs font-semibold text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} /> {t.fbAdded}
                </span>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card
              icon={Boxes}
              title={t.fb2t}
              body={t.fb2b}
              className="h-full"
            >
              <div className="mt-4 space-y-2">
                {t.fbStock.map((s) => (
                  <div key={s.name}>
                    <div className="flex justify-between font-mono text-[11px]">
                      <span className="text-muted-foreground">{s.name}</span>
                      <span className={s.warn ? "font-semibold text-amber-700 dark:text-amber-400" : "text-foreground"}>
                        {s.pct}%{s.warn ? t.fbReorder : ""}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-muted">
                      <motion.div
                        className={`h-full rounded-full ${s.warn ? "bg-amber-500" : "bg-primary"}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal>
            <Card
              icon={BarChart3}
              title={t.fb3t}
              body={t.fb3b}
              className="h-full"
            >
              <div className="mt-4 flex items-end gap-1.5" aria-hidden>
                {[38, 52, 44, 66, 58, 82, 74, 95].map((h, i) => (
                  <motion.div
                    key={i}
                    className={`w-full rounded-t-md ${i === 7 ? "bg-primary" : "bg-primary/25"}`}
                    initial={{ height: 0 }}
                    whileInView={{ height: h * 0.55 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  />
                ))}
              </div>
              <p className="mt-2 font-mono text-[11px] text-muted-foreground">{t.fbPeak}</p>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card
              icon={Store}
              title={t.fb4t}
              body={t.fb4b}
              className="h-full"
            >
              <a
                href="#pricing"
                className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-primary hover:underline"
              >
                {t.fb4link} <ArrowUpRight className="h-4 w-4" />
              </a>
            </Card>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-[#10201a] p-6 text-white dark:bg-card dark:ring-1 dark:ring-border dark:text-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                <Users className="h-5 w-5" />
              </span>
              <div className="mt-4">
                <h3 className="text-[17px] font-bold tracking-tight">{t.fb5t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70 dark:text-muted-foreground">{t.fb5b}</p>
              </div>
              <a
                href="#start"
                className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#10201a] dark:bg-primary dark:text-white transition-colors hover:bg-emerald-50"
              >
                {t.fb5cta} <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
