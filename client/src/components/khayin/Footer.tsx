import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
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
    <section id="start" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20">
      <Reveal className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-border bg-card px-6 py-10 text-center shadow-sm sm:px-10">
          <div className="mx-auto max-w-xl">
            <h2 className={`text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl ${lang === "my" ? "text-balance !leading-[1.55]" : ""}`}>
              {t.ctaTitle1}
              <br />
              <span className={lang === "my" ? "font-normal text-primary" : "font-serif-accent font-normal text-primary"}>{t.ctaTitle2}</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{t.ctaSub}</p>

            {done ? (
              <div className="mx-auto mt-7 flex max-w-md items-center justify-center gap-2.5 rounded-full bg-primary/10 px-5 py-3.5 text-sm font-semibold text-primary ring-1 ring-primary/20">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                {t.ctaDonePrefix} {email} {t.ctaDoneSuffix}
              </div>
            ) : (
              <form onSubmit={submit} className="mx-auto mt-7 max-w-md" noValidate>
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
                    className="w-full flex-1 rounded-full border border-border bg-background px-5 py-3 text-[15px] text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary/60"
                  />
                  <button
                    type="submit"
                    className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#0b6a52]"
                  >
                    {t.ctaButton}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
                {error && (
                  <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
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
