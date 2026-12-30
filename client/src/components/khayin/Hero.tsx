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
import {
  createChipCoordinator,
  STAGE_COUNT,
  type ChipCoordinator,
} from "./chipCoordinator";

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Floating order chips — the living background behind the headline.   */
/* Each chip cycles: Received → Acknowledged → Preparing → Ready.      */
/* Amounts/order numbers only — no drink names, so no shop's menu      */
/* is implied. Everything pauses when the hero leaves the viewport.    */
/* Stage state is owned by Hero and advanced through a shared          */
/* coordinator (chipCoordinator.ts) that hard-caps how many chips may  */
/* share a stage — so chips never all flip to "Received" together.     */
/* Positions are deliberately asymmetric (no mirrored pairs), and      */
/* each chip wanders on its own slow path — own drift amplitudes,      */
/* periods and tilt — so they roam instead of bobbing in place.        */
/* ------------------------------------------------------------------ */

// Labels come from i18n (t.chipStages); icons/tones are presentation.
const STAGE_META = [
  { icon: Inbox, tone: "bg-muted text-muted-foreground" },
  { icon: Check, tone: "bg-primary/10 text-primary" },
  { icon: CupSoda, tone: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300" },
  { icon: CheckCircle2, tone: "bg-emerald-600 text-white" },
] as const;

type ChipSpec = {
  no: string;
  amountUsd: number;
  className: string;
  depth: number; // parallax strength (px at full mouse travel)
  wanderX: number; // horizontal drift amplitude (px)
  wanderY: number; // vertical drift amplitude (px)
  wanderDur: number; // drift period (s) — all different, none in sync
  rotBase: number; // resting tilt (deg)
  rotAmp: number; // tilt sway amplitude (deg)
  offset: number; // starting stage so chips don't sync up
  period: number; // this chip's own stage-change cadence (ms) — all different
};

const CHIPS: ChipSpec[] = [
  { no: "#1048", amountUsd: 5.7, className: "left-[3%] top-[17%]", depth: 18, wanderX: 24, wanderY: 16, wanderDur: 11, rotBase: -2, rotAmp: 2.2, offset: 0, period: 1730 },
  { no: "#1049", amountUsd: 4.3, className: "right-[4%] top-[8%]", depth: -20, wanderX: 26, wanderY: 13, wanderDur: 13.5, rotBase: 1.5, rotAmp: 2.8, offset: 2, period: 2290 },
  { no: "#1050", amountUsd: 6.1, className: "left-[6%] top-[32%]", depth: -16, wanderX: 20, wanderY: 19, wanderDur: 15, rotBase: 2, rotAmp: 1.8, offset: 1, period: 2710 },
  { no: "#1051", amountUsd: 3.8, className: "right-[3%] top-[27%]", depth: 20, wanderX: 22, wanderY: 15, wanderDur: 12, rotBase: -1.5, rotAmp: 3, offset: 3, period: 1940 },
  { no: "#1052", amountUsd: 4.9, className: "hidden xl:block left-[11%] top-[6%]", depth: 22, wanderX: 30, wanderY: 12, wanderDur: 16, rotBase: 2.5, rotAmp: 2, offset: 1, period: 3080 },
  { no: "#1053", amountUsd: 6.4, className: "hidden xl:block right-[7%] top-[40%]", depth: -22, wanderX: 26, wanderY: 21, wanderDur: 14, rotBase: -2.5, rotAmp: 2.4, offset: 3, period: 2520 },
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
  stage,
  order,
  active,
  parallaxX,
  parallaxY,
}: {
  spec: ChipSpec;
  stage: number;
  order: { no: string; amountUsd: number };
  active: boolean;
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
}) {
  const { t, lang, money } = useLang();
  const reduce = useReducedMotion();

  const x = useTransform(parallaxX, (v) => v * spec.depth);
  const y = useTransform(parallaxY, (v) => v * spec.depth * 0.6);
  const s = STAGE_META[stage];
  const Icon = s.icon;
  const label = t.chipStages[stage] ?? "";

  return (
    <motion.div
      style={{ x, y }}
      className={`absolute ${spec.className}`}
      aria-hidden
    >
      <motion.div
        animate={
          active && !reduce
            ? {
                x: [0, spec.wanderX * 0.6, 0, -spec.wanderX * 0.6, 0],
                y: [0, -spec.wanderY * 0.6, 0, spec.wanderY * 0.6, 0],
                rotate: [spec.rotBase - spec.rotAmp * 0.5, spec.rotBase + spec.rotAmp * 0.5, spec.rotBase - spec.rotAmp * 0.5],
              }
            : { x: 0, y: 0, rotate: spec.rotBase }
        }
        transition={
          active && !reduce
            ? {
                x: { duration: spec.wanderDur * 1.5, repeat: Infinity, ease: "easeInOut" },
                y: { duration: spec.wanderDur * 2.05, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: spec.wanderDur * 1.25, repeat: Infinity, ease: "easeInOut" },
              }
            : { duration: 0.3 }
        }
        className="flex items-center gap-2 rounded-full border border-border bg-card/90 py-1.5 pl-1.5 pr-3.5 shadow-md backdrop-blur-sm"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={stage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease }}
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease }}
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

  // Chip stages live here, advanced by one shared coordinator that
  // caps how many chips can share a stage (max 1 "Received"). Timers
  // run only while the hero is on screen; a blocked chip retries
  // shortly after. Coordinator state persists across scroll-away.
  const coordinatorRef = useRef<ChipCoordinator | null>(null);
  if (!coordinatorRef.current) {
    coordinatorRef.current = createChipCoordinator(
      CHIPS.map((c) => c.offset),
      CHIPS.map((c) => c.period / 2200),
    );
  }
  const [stages, setStages] = useState<number[]>(() =>
    CHIPS.map((c) => ((c.offset % STAGE_COUNT) + STAGE_COUNT) % STAGE_COUNT),
  );
  const [orders, setOrders] = useState(() =>
    CHIPS.map((c) => ({ no: c.no, amountUsd: c.amountUsd })),
  );

  useEffect(() => {
    if (!heroInView || reduce) return;
    const coord = coordinatorRef.current;
    if (!coord) return;
    let cancelled = false;
    const timers = new Map<number, ReturnType<typeof setTimeout>>();
    const schedule = (id: number, delay: number) => {
      timers.set(
        id,
        setTimeout(() => {
          if (cancelled) return;
          if (coord.tryAdvance(id)) {
            const next = coord.stageOf(id);
            setStages(CHIPS.map((_, i) => coord.stageOf(i)));
            // Wrapping back to "Received" means a new order arrived.
            if (next === 0) {
              setOrders((prev) => prev.map((o, i) => (i === id ? randomOrder() : o)));
            }
            schedule(id, coord.nextDelay(id));
          } else {
            // Destination stage is full — retry in a moment.
            schedule(id, 300 + Math.random() * 400);
          }
        }, delay),
      );
    };
    // Stagger the first step per chip so mount order can't sync them.
    CHIPS.forEach((c, id) => schedule(id, 500 + c.offset * 430 + Math.random() * 500));
    return () => {
      cancelled = true;
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [heroInView, reduce]);

  // Mouse parallax (normalised -1..1) + a soft spotlight that follows
  // the cursor in pixels, Manus-login style. Springs keep both calm.
  const nx = useMotionValue(0);
  const ny = useMotionValue(0);
  const gx = useMotionValue(-9999);
  const gy = useMotionValue(-9999);
  const sx = useSpring(nx, { stiffness: 55, damping: 20, mass: 0.5 });
  const sy = useSpring(ny, { stiffness: 55, damping: 20, mass: 0.5 });
  const glowX = useSpring(useTransform(gx, (v) => v - 320), { stiffness: 90, damping: 26 });
  const glowY = useSpring(useTransform(gy, (v) => v - 320), { stiffness: 90, damping: 26 });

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
        <motion.div
          style={{ x: glowX, y: glowY }}
          className="pointer-events-none absolute left-0 top-0 hidden h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(14,122,95,0.14),transparent_65%)] lg:block"
          aria-hidden
        />
      )}
      {/* Floating order chips behind the headline (desktop/tablet edges only) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
        {CHIPS.map((c, i) => (
          <OrderChip
            key={c.no}
            spec={c}
            stage={stages[i] ?? 0}
            order={orders[i] ?? { no: c.no, amountUsd: c.amountUsd }}
            active={heroInView}
            parallaxX={sx}
            parallaxY={sy}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className={lang === "my" ? "text-[2.05rem] font-extrabold leading-[1.55] text-foreground sm:text-6xl sm:leading-[1.4] lg:text-[4.25rem]" : "text-[2.75rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-foreground sm:text-7xl sm:leading-[0.98] lg:text-[5.5rem]"}
          >
            {t.heroTitle1}
            <br />
            <span className={lang === "my" ? "font-normal text-primary" : "font-serif-accent font-normal text-primary"}>{t.heroTitle2}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease }}
            className={`mx-auto mt-6 max-w-xl text-base text-muted-foreground sm:mt-7 sm:text-xl ${lang === "my" ? "leading-relaxed text-balance" : "leading-snug"}`}
          >
            {t.heroSub1}
            <br />
            {t.heroSub2}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <motion.a
              href="#start"
              initial={reduce ? false : { scale: 0.97 }}
              animate={{ scale: 1 }}
              whileHover={reduce ? undefined : { scale: 1.025, transition: { duration: 0.16, ease: "easeOut" } }}
              whileTap={reduce ? undefined : { scale: 0.985, transition: { duration: 0.1 } }}
              transition={{ type: "spring", stiffness: 260, damping: 28, delay: 0.18 }}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-7 py-3.5 text-base font-bold text-white dark:text-primary-foreground transition-colors hover:bg-[#0b6a52] dark:hover:bg-[#5eead4] sm:w-auto"
            >
              {t.heroCta1}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </motion.a>
            <motion.a
              href="#pricing"
              initial={reduce ? false : { scale: 0.97 }}
              animate={{ scale: 1 }}
              whileHover={reduce ? undefined : { scale: 1.025, transition: { duration: 0.16, ease: "easeOut" } }}
              whileTap={reduce ? undefined : { scale: 0.985, transition: { duration: 0.1 } }}
              transition={{ type: "spring", stiffness: 260, damping: 28, delay: 0.24 }}
              className="inline-flex w-full items-center justify-center rounded-lg border border-border bg-card px-7 py-3.5 text-base font-bold text-foreground transition-colors hover:bg-accent sm:w-auto"
            >
              {t.heroCta2}
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease }}
          className="relative mx-auto mt-14 max-w-5xl sm:mt-20"
        >
          <PosDemo />
        </motion.div>

        <div className="pb-16 pt-10 sm:pb-24" />
      </div>
    </section>
  );
}
