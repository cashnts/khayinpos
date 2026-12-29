import { Reveal } from "./Reveal";

const PROMISES = [
  {
    title: "One flat price",
    body: "No per-order fees. No surprise add-ons.",
  },
  {
    title: "Built for teashops first",
    body: "Sugar, ice, and toppings at the centre — not an afterthought.",
  },
  {
    title: "Talk to the founder",
    body: "KhaYin is one person. Support comes from me, not a queue.",
  },
];

export default function Founder() {
  return (
    <section id="founder" className="scroll-mt-24 border-y border-border bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <h2 className="text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl sm:leading-[1.05]">
              One founder.
              <br />
              <span className="font-serif-accent font-normal text-primary">One promise.</span>
            </h2>
            <div className="mt-6 max-w-md space-y-4 text-lg leading-snug text-muted-foreground">
              <p>In 2026 I shadowed 40 teashops. Every one was overpaying for POS — or had none at all.</p>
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
            {PROMISES.map((p, i) => (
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
