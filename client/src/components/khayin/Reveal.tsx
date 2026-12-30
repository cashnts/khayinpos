import { motion, useInView, useReducedMotion } from "framer-motion";
import type { RefObject } from "react";
import type { ReactNode } from "react";

/**
 * Single scroll-reveal primitive for the whole page.
 * Calm, Sapiom-style: content fades in with a short rise as it
 * enters the viewport, then stays put. The trigger band is most
 * of the screen (10% margin top/bottom) with a low `amount`
 * threshold, so a section starts settling in early — well before
 * its midpoint — instead of popping in half-faded at the last
 * moment. The wide band also means tall blocks (a full grid
 * taller than the viewport) can always reach the threshold.
 *
 * `once: true` is deliberate: with a two-way trigger, an element
 * resting exactly on the threshold line flickers in and out as
 * you scroll (and whenever layout shifts from fonts/images).
 * Playing once removes that glitch class entirely — each block
 * animates a single time when first reached and never reverts.
 *
 * Animation budget (one motion per section, so scrolling feels calm):
 * - ONE <Reveal> per section/block — never nest reveals inside reveals,
 *   and never stagger-delay siblings (they trigger together as one block).
 * - Charts/bars inside a section are driven by `useMiddleBand` on their
 *   section container (see below), not by their own whileInView clocks.
 * - `amount` — fraction of the element that must be in the band
 *   before it triggers (default 0.2, so it fires early on entry).
 * - `y` — rise distance in px (default 6; use 0 for a pure fade)
 * - `variant="header"` — section titles get a slightly longer,
 *   softer slide-up (14px) so the heading settles in ahead of the
 *   content below it. Content blocks keep the shorter, quieter fade.
 *
 * Timing: opacity and movement share one transition, but opacity
 * finishes a touch earlier than the rise (0.55s vs 0.7s for
 * headers, 0.45s vs 0.55s for content) on a gentle ease-out curve
 * ([0.22, 1, 0.36, 1]) — fast enough at the start to feel responsive,
 * then a long soft landing instead of a hard stop.
 */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 6,
  amount = 0.2,
  variant = "content",
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  amount?: number;
  variant?: "content" | "header";
  className?: string;
}) {
  const reduce = useReducedMotion();
  const isHeader = variant === "header";
  const rise = isHeader ? 14 : y;
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: rise }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin: "-10% 0px -10% 0px" }}
      transition={{
        delay,
        ease: EASE_OUT,
        opacity: { duration: isHeader ? 0.55 : 0.45 },
        y: { duration: isHeader ? 0.7 : 0.55 },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Charts/progress gate: true once the container's leading edge
 * reaches the middle of the viewport, and stays true afterwards.
 *
 * Implemented as the plain viewport shrunk from the TOP only
 * (-50% top margin): the container triggers when 0% of it has
 * entered but its top edge crosses mid-screen — i.e. the chart
 * is properly in view and its growth is observable, not finished
 * during the approach. Using a symmetric shrunken band with a
 * high `amount` instead would NEVER fire for containers taller
 * than the band (a 590px grid vs a 550px middle band at 50%),
 * which is exactly the "charts don't play" bug this replaces.
 * `once: true` keeps the flicker fix: bars never reset or replay.
 * Use ONE call per section container to drive its charts/bars together,
 * instead of giving every bar its own whileInView trigger.
 */
export function useMiddleBand(ref: RefObject<HTMLElement | null>) {
  return useInView(ref, { once: true, amount: 0, margin: "-50% 0px 0px 0px" });
}

/**
 * Fades in a list of children one after another — same early-band
 * timing as <Reveal>, so the stagger plays once you're looking at it.
 * Wrap the list in <Stagger> and each child in <StaggerItem>.
 * Prefer a single <Reveal> around the whole list; stagger only where
 * the list IS the section's content (e.g. founder promises).
 */
export function Stagger({
  children,
  className,
  gap = 0.08,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2, margin: "-10% 0px -10% 0px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: reduce ? 0 : gap } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={
        reduce
          ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
          : {
              hidden: { opacity: 0, y: 6 },
              show: {
                opacity: 1,
                y: 0,
                transition: {
                  ease: EASE_OUT,
                  opacity: { duration: 0.45 },
                  y: { duration: 0.55 },
                },
              },
            }
      }
    >
      {children}
    </motion.div>
  );
}
