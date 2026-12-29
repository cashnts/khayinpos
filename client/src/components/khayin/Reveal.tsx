import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Single scroll-reveal primitive for the whole page.
 * Calm, Sapiom-style: content fades in with a short rise once it is
 * mostly inside the viewport — in BOTH directions. The trigger band
 * is the middle of the screen, so on the way down an element is
 * already settled before you reach it (no half-faded "in-between"
 * state), and on the way up it fades out only after it has clearly
 * left. `amount` is kept at 0.4 (not 0.5+) so tall wrappers — a
 * pricing card or calculator panel taller than the shrunken middle
 * band — can still reach the threshold instead of sitting invisible
 * or half-faded while you scroll past their midpoint.
 *
 * - `delay` — small offset for siblings (keep <= 0.15, or use <Stagger>)
 * - `y` — rise distance in px (default 10; use 0 for a pure fade)
 */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 10,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.4, margin: "-18% 0px -18% 0px" }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Fades in a list of children one after another — same middle-band
 * timing as <Reveal>, so the stagger plays once you're looking at it.
 * Wrap the list in <Stagger> and each child in <StaggerItem>.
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
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.3, margin: "-18% 0px -18% 0px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: gap } },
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
              hidden: { opacity: 0, y: 10 },
              show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
            }
      }
    >
      {children}
    </motion.div>
  );
}
