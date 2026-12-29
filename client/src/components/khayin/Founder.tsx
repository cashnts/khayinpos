import { Reveal } from "./Reveal";
import { useLang } from "./i18n";



export default function Founder() {
  const { t, lang } = useLang();
  return (
    <section id="founder" className="scroll-mt-24 border-y border-border bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <h2 className={`text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl sm:leading-[1.05] ${lang === "my" ? "!leading-[1.55]" : ""} ${lang === "my" ? "text-balance" : ""}`}>
              {t.founderTitle1}
              <br />
              <span className={lang === "my" ? "font-normal text-primary" : "font-serif-accent font-normal text-primary"}>{t.founderTitle2}</span>
            </h2>
            <div className="mt-6 max-w-md space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>{t.founderBody[0]}</p>
              <p>{t.founderBody[1]}</p>
              <p className="font-semibold text-foreground">{t.founderBody[2]}</p>
            </div>
            <div className="mt-7 flex items-center gap-3.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-base font-bold text-white">
                KY
              </span>
              <div>
                <p className="font-bold text-foreground">{t.founderName}</p>
                <p className="text-sm text-muted-foreground">{t.founderRole}</p>
              </div>
            </div>
          </Reveal>

          <div className="space-y-4">
            {t.promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <h3 className="text-[17px] font-bold tracking-tight text-foreground">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
