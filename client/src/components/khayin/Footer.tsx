import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Leaf } from "lucide-react";
import { Reveal } from "./Reveal";
import { Logo } from "./Nav";

export function FinalCta() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid work email.");
      return;
    }
    setError("");
    setDone(true);
  };

  return (
    <section id="start" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24">
      <Reveal className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl bg-[#10201a] px-6 py-14 text-center text-white sm:px-12">
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_55%_80%_at_50%_0%,rgba(42,165,131,0.35),transparent)]"
            aria-hidden
          />
          <div className="relative mx-auto max-w-xl">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-lg">
              <Leaf className="h-6 w-6" strokeWidth={2.2} />
            </span>
            <h2 className="mt-6 text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
              Your next rush hour, <span className="font-serif-accent text-emerald-300">handled.</span>
            </h2>
            <p className="mt-4 leading-relaxed text-white/70">
              Join the teashops switching to KhaYin. Free for 30 days on your own tablet — menu imported, staff
              trained in an afternoon, founder on call.
            </p>

            {done ? (
              <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2.5 rounded-full bg-white/10 px-5 py-3.5 text-sm font-semibold text-emerald-200 ring-1 ring-emerald-300/30">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                You’re in — check {email} for your setup link.
              </div>
            ) : (
              <form onSubmit={submit} className="mx-auto mt-8 max-w-md" noValidate>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <label htmlFor="cta-email" className="sr-only">
                    Work email
                  </label>
                  <input
                    id="cta-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@yourteashop.com"
                    className="w-full flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-3.5 text-[15px] text-white placeholder:text-white/40 outline-none backdrop-blur transition-colors focus:border-emerald-300/60 focus:bg-white/15"
                  />
                  <button
                    type="submit"
                    className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-[#10201a] transition-colors hover:bg-emerald-50"
                  >
                    Start free
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
                {error && (
                  <p role="alert" className="mt-3 text-sm text-red-300">
                    {error}
                  </p>
                )}
                <p className="mt-3.5 font-mono text-[11px] text-white/40">
                  No credit card · No hardware lease · Cancel in two clicks
                </p>
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function Footer() {
  const cols: { title: string; links: { label: string; href: string }[] }[] = [
    {
      title: "Product",
      links: [
        { label: "Features", href: "#features" },
        { label: "How it works", href: "#how" },
        { label: "Pricing", href: "#pricing" },
        { label: "Savings calculator", href: "#calculator" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Founder story", href: "#founder" },
        { label: "FAQ", href: "#faq" },
        { label: "Start free", href: "#start" },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              The cloud POS for teashops and small restaurants. Founded 2026 by one person, priced for everyone else.
            </p>
            <p className="mt-4 font-mono text-[11px] text-muted-foreground">
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-primary align-middle" />
              All systems selling
            </p>
          </div>
          <div className="flex gap-14">
            {cols.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <h3 className="eyebrow text-muted-foreground">{c.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 font-mono text-[11px] text-muted-foreground sm:flex-row">
          <p>© 2026 KhaYin. All rights reserved.</p>
          <p>Priced for teashops. Built for every small restaurant.</p>
        </div>
      </div>
    </footer>
  );
}
