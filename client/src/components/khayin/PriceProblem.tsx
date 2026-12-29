import { BadgeDollarSign, HandCoins, MonitorSmartphone, FileX2 } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { useLang } from "./i18n";

const ROW_VALUES = [89, 59, 47, 25];

export default function PriceProblem() {
  const { t, lang, money } = useLang();
  const legacyTotal = ROW_VALUES.reduce((s, v) => s + v, 0);

  return (
    <section className="border-y border-border bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className={`text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl sm:leading-[1.05] ${lang === "my" ? "!leading-[1.55]" : ""} ${lang === "my" ? "text-balance" : ""}`}>
              {t.ppTitle1}
              <br />
              <span className={lang === "my" ? "font-normal text-primary" : "font-serif-accent font-normal text-primary"}>{t.ppTitle2}</span>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
              {t.ppBody}
            </p>
            <Stagger className="mt-8 space-y-4" gap={0.09}>
              {[
                { icon: HandCoins, title: t.ppF1t, body: t.ppF1b },
                { icon: MonitorSmartphone, title: t.ppF2t, body: t.ppF2b },
                { icon: FileX2, title: t.ppF3t, body: t.ppF3b },
              ].map((f) => (
                <StaggerItem key={f.title}>
                  <div className="flex gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <f.icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-foreground">{f.title}</h3>
                      <p className="text-sm text-muted-foreground">{f.body}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-2xl border border-border bg-background">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-border bg-muted/60 px-5 py-3.5">
                <BadgeDollarSign className="h-4.5 w-4.5 text-primary" />
                <h3 className="text-sm font-bold text-foreground">{t.ppCardTitle}</h3>
                <span className="ml-auto font-mono text-[11px] leading-relaxed text-muted-foreground">{t.ppPerMonth}</span>
              </div>
              <ul className="divide-y divide-border px-5">
                {ROW_VALUES.map((v, i) => (
                  <li key={t.ppRows[i]} className="flex items-center justify-between gap-4 py-3.5">
                    <span className="text-sm text-muted-foreground">{t.ppRows[i]}</span>
                    <span className="font-mono text-sm font-semibold text-foreground line-through decoration-red-400/70 decoration-2">
                      {money(v)}
                    </span>
                  </li>
                ))}
                <li className="flex items-center justify-between gap-4 py-3.5">
                  <span className="text-sm font-medium text-muted-foreground">{t.ppLegacyTotal}</span>
                  <span className="font-mono text-base font-bold text-red-600 dark:text-red-400 line-through decoration-red-500 decoration-2">
                    {money(legacyTotal)}
                  </span>
                </li>
              </ul>
              <div className="flex items-center justify-between gap-4 bg-primary px-5 py-4 text-white dark:text-primary-foreground">
                <p className="text-sm font-bold">KhaYin</p>
                <p className="font-mono text-2xl font-bold">
                  {money(19)}<span className="text-sm font-medium text-white/80">{t.ppMo}</span>
                </p>
              </div>
              <p className="px-5 py-3 text-center font-mono text-[11px] text-muted-foreground">
                {t.ppKeep} {money(legacyTotal - 19)}{t.ppKeepSuffix}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
