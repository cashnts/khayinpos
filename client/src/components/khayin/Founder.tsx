import { Quote } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { TESTIMONIALS } from "./data";

export default function Founder() {
  return (
    <section id="founder" className="scroll-mt-24 border-y border-border bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <Eyebrow>Founded 2026</Eyebrow>
            <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl sm:leading-[1.05]">
              One founder.
              <br />
              <span className="font-serif-accent font-normal text-primary">One promise.</span>
            </h2>
            <div className="mt-6 max-w-md space-y-4 text-lg leading-snug text-muted-foreground">
              <p>
                In 2026 I shadowed 40 teashops. Every one was overpaying for POS — or had none at all.
              </p>
              <p>So I built KhaYin: fast modifiers, your own tablet, $19/month.</p>
              <p className="font-semibold text-foreground">If KhaYin ever gets expensive, it stops being KhaYin.</p>
            </div>
            <div className="mt-7 flex items-center gap-3.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-base font-bold text-white">
                KY
              </span>
              <div>
                <p className="font-bold text-foreground">The founder, KhaYin</p>
                <p className="text-sm text-muted-foreground">I still answer every support message.</p>
              </div>
            </div>
          </Reveal>

          <div className="space-y-4">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <figure className="rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <Quote className="h-5 w-5 text-primary/50" aria-hidden />
                  <blockquote className="mt-3 text-[17px] leading-snug text-foreground">“{t.quote}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                      {t.initials}
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-foreground">{t.name}</span>
                      <span className="block text-[13px] text-muted-foreground">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
