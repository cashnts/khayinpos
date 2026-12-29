import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, Check, CheckCircle2, CupSoda, Inbox } from "lucide-react";
import PosDemo from "./PosDemo";
import { useLang } from "./i18n";

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Floating order chips — the living background behind the headline.   */
/* Each chip cycles: Received → Acknowledged → Preparing → Ready.      */
/* Amounts/order numbers only — no drink names, so no shop's menu      */
/* is implied. Everything pauses when the hero leaves the viewport.    */
/* ------------------------------------------------------------------ */

const STAGES = [
  { en: "Received", my: "အော်ဒါရောက်ပြီ", icon: Inbox, tone: "bg-muted text-muted-foreground" },
  { en: "Acknowledged", my: "လက်ခံပြီ", icon: Check, tone: "bg-primary/10 text-primary" },
  { en: "Preparing", my: "ဖျော်နေပြီ", icon: CupSoda, tone: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300" },
  { en: "Ready", my: "အသင့်ဖြစ်ပြီ", icon: CheckCircle2, tone: "bg-emerald-600 text-white" },
] as const;

type ChipSpec = {
  no: string;
  amountUsd: number;
  className: string;
  depth: number; // parallax strength (px at full mouse travel)
  floatDur: number;
  offset: number; // starting stage so chips don't sync up
};

const CHIPS: ChipSpec[] = [
  { no: "#1048", amountUsd: 5.7, className: "left-[1%] top-[14%]", depth: 18, floatDur: 4.4, offset: 0 },
  { no: "#1049", amountUsd: 4.3, className: "right-[1%] top-[10%]", depth: -20, floatDur: 5.2, offset: 2 },
  { no: "#1050", amountUsd: 6.1, className: "left-[2%] top-[41%]", depth: -16, floatDur: 4.8, offset: 1 },
  { no: "#1051", amountUsd: 3.8, className: "right-[2%] top-[37%]", depth: 20, floatDur: 4, offset: 3 },
  { no: "#1052", amountUsd: 4.9, className: "hidden xl:block left-[5%] top-[26%]", depth: 22, floatDur: 4.2, offset: 1 },
  { no: "#1053", amountUsd: 6.4, className: "hidden xl:block right-[5%] top-[24%]", depth: -22, floatDur: 4.8, offset: 3 },
];

/* Each chip gets a fresh random order number + amount whenever it
   completes a cycle, so the background reads like a live stream of
   different orders instead of the same few looping forever. */
function randomOrder() {
  const no = `#${1000 + Math.floor(Math.random() * 9000)}`;
  const amountUsd = Math.round((3.2 + Math.random() * 4.6) * 10) / 10;
  return { no, amountUsd };
}

function OrderChip({
  spec,
  active,
  parallaxX,
  parallaxY,
}: {
  spec: ChipSpec;
  active: boolean;
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
}) {
  const { t, lang, money } = useLang();
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(spec.offset % STAGES.length);
  const [order, setOrder] = useState(() => ({ no: spec.no, amountUsd: spec.amountUsd }));

  // Cycle Received → Acknowledged → Preparing → Ready, but only
  // while the hero is actually on screen.
  useEffect(() => {
    if (!active || reduce) return;
    const period = 1700 + spec.offset * 180;
    const id = setInterval(() => {
      setStage((s) => {
        const next = (s + 1) % STAGES.length;
        // Wrapping back to "Received" means a new order just arrived.
        if (next === 0) setOrder(randomOrder());
        return next;
      });
    }, period);
    return () => clearInterval(id);
  }, [active, reduce, spec.offset]);

  const x = useTransform(parallaxX, (v) => v * spec.depth);
  const y = useTransform(parallaxY, (v) => v * spec.depth * 0.6);
  const s = STAGES[stage];
  const Icon = s.icon;
  const label = lang === "my" ? s.my : s.en;

  return (
    <motion.div
      style={{ x, y }}
      className={`absolute ${spec.className}`}
      aria-hidden
    >
      <motion.div
        animate={active && !reduce ? { y: [0, -14, 0], rotate: [-1, 1.6, -1] } : { y: 0, rotate: 0 }}
        transition={{ duration: spec.floatDur, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center gap-2 rounded-full border border-border bg-card/90 py-1.5 pl-1.5 pr-3.5 shadow-md backdrop-blur-sm"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={stage}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 17 }}
            className={`flex h-6 w-6 items-center justify-center rounded-full ${s.tone}`}
          >
            <Icon className="h-3.5 w-3.5" strokeWidth={2.5} />
          </motion.span>
        </AnimatePresence>
        <span className="font-mono text-xs font-bold text-foreground">{order.no}</span>
        <span className="font-mono text-xs text-muted-foreground">{money(order.amountUsd)}</span>
        <span className="h-3 w-px bg-border" />
        <motion.span
          key={stage}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease }}
          className="text-xs font-semibold text-foreground"
        >
          {label}
        </motion.span>
        <span className="sr-only">{t.posPaid}</span>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const heroInView = useInView(sectionRef, { amount: 0.15 });

  // Mouse parallax (normalised -1..1) + a soft spotlight that follows
  // the cursor in pixels, Manus-login style. Springs keep both calm.
  const nx = useMotionValue(0);
  const ny = useMotionValue(0);
  const gx = useMotionValue(-9999);
  const gy = useMotionValue(-9999);
  const sx = useSpring(nx, { stiffness: 90, damping: 18, mass: 0.4 });
  const sy = useSpring(ny, { stiffness: 90, damping: 18, mass: 0.4 });
  const glowX = useSpring(useTransform(gx, (v) => v - 320), { stiffness: 140, damping: 24 });
  const glowY = useSpring(useTransform(gy, (v) => v - 320), { stiffness: 140, damping: 24 });
  const warmX = useSpring(useTransform(gx, (v) => v - 200), { stiffness: 45, damping: 20 });
  const warmY = useSpring(useTransform(gy, (v) => v - 200), { stiffness: 45, damping: 20 });

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    gx.set(e.clientX - r.left);
    gy.set(e.clientY - r.top);
    nx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    ny.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={onMouseMove}
      className="relative overflow-hidden pt-32 sm:pt-40"
    >
      <div className="hero-grid-bg absolute inset-0" aria-hidden />
      {/* Cursor spotlight — pauses naturally with the page; static for reduced motion */}
      {!reduce && (
        <>
          <motion.div
            style={{ x: warmX, y: warmY }}
            className="pointer-events-none absolute left-0 top-0 hidden h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(217,119,6,0.10),transparent_65%)] lg:block"
            aria-hidden
          />
          <motion.div
            style={{ x: glowX, y: glowY }}
            className="pointer-events-none absolute left-0 top-0 hidden h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(14,122,95,0.18),transparent_65%)] lg:block"
            aria-hidden
          />
        </>
      )}
      {/* Floating order chips behind the headline (desktop/tablet edges only) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
        {CHIPS.map((c) => (
          <OrderChip key={c.no} spec={c} active={heroInView} parallaxX={sx} parallaxY={sy} />
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className={lang === "my" ? "text-[2.05rem] font-extrabold leading-[1.55] text-foreground sm:text-6xl sm:leading-[1.4] lg:text-[4.25rem]" : "text-[2.75rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-foreground sm:text-7xl sm:leading-[0.98] lg:text-[5.5rem]"}
          >
            {t.heroTitle1}
            <br />
            <span className={lang === "my" ? "font-normal text-primary" : "font-serif-accent font-normal text-primary"}>{t.heroTitle2}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease }}
            className={`mx-auto mt-6 max-w-xl text-base text-muted-foreground sm:mt-7 sm:text-xl ${lang === "my" ? "leading-relaxed text-balance" : "leading-snug"}`}
          >
            {t.heroSub1}
            <br />
            {t.heroSub2}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="#start"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-7 py-3.5 text-base font-bold text-white dark:text-primary-foreground transition-colors hover:bg-[#0b6a52] dark:hover:bg-[#5eead4] sm:w-auto"
            >
              {t.heroCta1}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#pricing"
              className="inline-flex w-full items-center justify-center rounded-lg border border-border bg-card px-7 py-3.5 text-base font-bold text-foreground transition-colors hover:bg-accent sm:w-auto"
            >
              {t.heroCta2}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22, ease }}
          className="relative mx-auto mt-14 max-w-5xl sm:mt-20"
        >
          <PosDemo />
        </motion.div>

        <div className="pb-16 pt-10 sm:pb-24" />
      </div>
    </section>
  );
}
