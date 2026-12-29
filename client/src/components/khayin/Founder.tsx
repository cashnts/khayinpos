import { Quote } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { TESTIMONIALS } from "./data";

export default function Founder() {
  return (
    <section id="founder" className="scroll-mt-24 border-y border-border bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <Eyebrow>Founded 2026 · One person, on purpose</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-[2.6rem] sm:leading-[1.1]">
              Built by a solo founder who got tired of{" "}
              <span className="font-serif-accent text-primary">watching teashops overpay.</span>
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                In early 2026, I spent three months sitting at teashop counters — not selling anything, just watching
                the lunch rush. Every shop had the same story: a POS quote that cost more than a part-time wage, a
                terminal they were renting from a stranger, and a menu forced into screens that didn’t understand
                sugar levels.
              </p>
              <p>
                So I built the POS I kept hearing about: fast modifiers, offline mode, your own tablet — and priced
                it like a tool for a small business, because it is one. No investors to please, no sales quota to
                hit. Just one person keeping the price low and answering support personally.
              </p>
              <p className="font-medium text-foreground">
                If KhaYin ever gets expensive, it stops being KhaYin. That’s the whole pitch.
              </p>
            </div>
            <div className="mt-7 flex items-center gap-3.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-base font-bold text-white">
                KY
              </span>
              <div>
                <p className="font-bold text-foreground">The founder</p>
                <p className="text-sm text-muted-foreground">Founder, KhaYin · 2026 — still answers every support ticket</p>
              </div>
            </div>
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {[
                { k: "40+", v: "teashops shadowed before writing code" },
                { k: "$19", v: "starting price, locked in writing" },
                { k: "1", v: "person. No sales team, no upsell scripts" },
              ].map((s) => (
                <div key={s.v} className="rounded-xl border border-border bg-background p-3.5 text-center">
                  <dt className="sr-only">{s.v}</dt>
                  <dd className="font-mono text-xl font-bold text-foreground">{s.k}</dd>
                  <dd className="mt-1 text-[11px] leading-snug text-muted-foreground">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="space-y-4">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <figure className="rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <Quote className="h-5 w-5 text-primary/50" aria-hidden />
                  <blockquote className="mt-3 leading-relaxed text-foreground">“{t.quote}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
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
            <Reveal delay={0.25}>
              <p className="px-1 pt-1 font-mono text-[11px] text-muted-foreground">
                Early-adopter stories — names used with permission, shops get a free year for telling them honestly.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
