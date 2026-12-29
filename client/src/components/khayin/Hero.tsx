import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PosDemo from "./PosDemo";
import { useLang } from "./i18n";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const { t, lang } = useLang();
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      <div className="hero-grid-bg absolute inset-0" aria-hidden />
      <div
        className="absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(14,122,95,0.10),transparent)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease }}
            className={lang === "my" ? "text-[2.05rem] font-extrabold leading-[1.55] text-foreground sm:text-6xl sm:leading-[1.4] lg:text-[4.25rem]" : "text-[2.75rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-foreground sm:text-7xl sm:leading-[0.98] lg:text-[5.5rem]"}
          >
            {t.heroTitle1}
            <br />
            <span className={lang === "my" ? "font-normal text-primary" : "font-serif-accent font-normal text-primary"}>{t.heroTitle2}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease }}
            className={`mx-auto mt-6 max-w-xl text-base text-muted-foreground sm:mt-7 sm:text-xl ${lang === "my" ? "leading-relaxed text-balance" : "leading-snug"}`}
          >
            {t.heroSub1}
            <br />
            {t.heroSub2}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="#start"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-7 py-3.5 text-base font-bold text-white shadow-md shadow-primary/20 transition-all hover:bg-[#0b6a52] sm:w-auto"
            >
              {t.heroCta1}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#pricing"
              className="inline-flex w-full items-center justify-center rounded-lg border border-border bg-card px-7 py-3.5 text-base font-bold text-foreground shadow-sm transition-colors hover:bg-accent sm:w-auto"
            >
              {t.heroCta2}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease }}
          className="relative mx-auto mt-14 max-w-5xl sm:mt-20"
        >
          <PosDemo />
          <div
            className="pointer-events-none absolute -inset-x-8 -bottom-10 h-24 bg-[radial-gradient(ellipse_at_center,rgba(14,122,95,0.16),transparent_70%)]"
            aria-hidden
          />
        </motion.div>

        <div className="pb-16 pt-10 sm:pb-24" />
      </div>
    </section>
  );
}
