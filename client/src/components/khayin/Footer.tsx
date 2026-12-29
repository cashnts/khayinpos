import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Leaf } from "lucide-react";
import { Reveal } from "./Reveal";
import { Logo } from "./Nav";
import { useLang } from "./i18n";

export function FinalCta() {
  const { t, lang } = useLang();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.ctaError);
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
            <h2 className={`mt-6 text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl ${lang === "my" ? "text-balance !leading-[1.55]" : ""}`}>
              {t.ctaTitle1}
              <br />
              <span className={lang === "my" ? "font-normal text-emerald-300" : "font-serif-accent font-normal text-emerald-300"}>{t.ctaTitle2}</span>
            </h2>
            <p className="mt-4 text-lg text-white/70">{t.ctaSub}</p>

            {done ? (
              <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2.5 rounded-full bg-white/10 px-5 py-3.5 text-sm font-semibold text-emerald-200 ring-1 ring-emerald-300/30">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                {t.ctaDonePrefix} {email} {t.ctaDoneSuffix}
              </div>
            ) : (
              <form onSubmit={submit} className="mx-auto mt-8 max-w-md" noValidate>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <label htmlFor="cta-email" className="sr-only">
                    {t.ctaEmailLabel}
                  </label>
                  <input
                    id="cta-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.ctaPlaceholder}
                    className="w-full flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-3.5 text-[15px] text-white placeholder:text-white/40 outline-none backdrop-blur transition-colors focus:border-emerald-300/60 focus:bg-white/15"
                  />
                  <button
                    type="submit"
                    className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-[#10201a] transition-colors hover:bg-emerald-50"
                  >
                    {t.ctaButton}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
                {error && (
                  <p role="alert" className="mt-3 text-sm text-red-300">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function Footer() {
  const { t } = useLang();
  const links = [
    { label: "Pricing", href: "#pricing" },
    { label: "How it works", href: "#how" },
    { label: "Founder", href: "#founder" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <Logo />
            <p className="mt-3 text-sm text-muted-foreground">{t.footerLine}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {t.footerLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-10 border-t border-border pt-6 font-mono text-[11px] text-muted-foreground">
          <p>{t.footerRights}</p>
        </div>
      </div>
    </footer>
  );
}
