import { motion } from "framer-motion";
import { ArrowRight, Check, PlayCircle } from "lucide-react";
import PosDemo from "./PosDemo";
import { SHOPS } from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="hero-grid-bg absolute inset-0" aria-hidden />
      <div
        className="absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(14,122,95,0.10),transparent)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-3.5 py-1.5 font-mono text-[11px] font-medium text-muted-foreground shadow-sm backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Now onboarding teashops · Founded 2026
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease }}
            className="mt-6 text-[2.6rem] font-bold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-6xl"
          >
            The cloud POS for teashops, at a price that{" "}
            <span className="font-serif-accent text-primary">actually fits.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease }}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Sugar levels, ice, extra pearls — KhaYin speaks teashop fluently, keeps selling when the wifi dies, and
            starts at <span className="font-semibold text-foreground">$19/month</span>. No hardware to lease. No
            per-order fees. No surprises.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="#start"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-[15px] font-semibold text-white shadow-md shadow-primary/20 transition-all hover:bg-[#0b6a52] sm:w-auto"
            >
              Start free for 30 days
              <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#how"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-6 py-3.5 text-[15px] font-semibold text-foreground shadow-sm transition-colors hover:bg-accent sm:w-auto"
            >
              <PlayCircle className="h-4.5 w-4.5 text-primary" />
              See how it works
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[13px] text-muted-foreground"
          >
            {["No credit card required", "Works offline", "Cancel anytime"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-primary" strokeWidth={3} /> {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease }}
          className="relative mx-auto mt-12 max-w-5xl sm:mt-16"
        >
          <PosDemo />
          <div
            className="pointer-events-none absolute -inset-x-8 -bottom-10 h-24 bg-[radial-gradient(ellipse_at_center,rgba(14,122,95,0.16),transparent_70%)]"
            aria-hidden
          />
        </motion.div>

        <div className="pb-14 pt-12 sm:pb-20">
          <p className="eyebrow text-center text-muted-foreground">Powering counters at independent teashops like</p>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {SHOPS.map((s) => (
              <li
                key={s}
                className="text-[15px] font-semibold tracking-tight text-foreground/40 transition-colors hover:text-foreground/70"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
