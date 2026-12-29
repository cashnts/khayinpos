import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Single scroll-reveal primitive for the whole page.
 * Calm, Sapiom-style: content fades in with a short rise as it enters
 * the viewport — in BOTH directions. Scrolling back up reverses the
 * fade, and scrolling down again replays it, so up and down feel the
 * same. No blur, no bounce, no hover-lift on the wrapper.
 *
 * - `delay` — small offset for siblings (keep <= 0.15, or use <Stagger>)
 * - `y` — rise distance in px (default 16; use 0 for a pure fade)
 */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 16,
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
      viewport={{ once: false, amount: 0.35, margin: "-15% 0px -15% 0px" }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Fades in a list of children one after another — and reverses the
 * stagger when scrolling back up, just like <Reveal>.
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
      viewport={{ once: false, amount: 0.25, margin: "-15% 0px -15% 0px" }}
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
              hidden: { opacity: 0, y: 14 },
              show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT } },
            }
      }
    >
      {children}
    </motion.div>
  );
}
