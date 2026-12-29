import { useMemo, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/*
 * Digit-by-digit price reveal (odometer style).
 *
 * Each digit sits in its own fixed-width column that rolls from 0 up to
 * the target digit. Columns are keyed by place value (units, tens, …),
 * so when a price grows a digit (9,000 → 10,000) existing columns keep
 * their identity and the new leading column rolls in from 0.
 * Non-digit characters ($ , . Ks) render statically.
 *
 * Self-gating: the roll starts only when THIS number scrolls into the
 * middle band of the viewport (not when its section first appears,
 * which fires too early on the way down), and replays whenever it
 * leaves and re-enters — scrolling up or down. While off-screen it
 * shows the plain final value. Reduced-motion always gets plain text.
 */
export default function DigitRoll({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, {
    amount: 0.8,
    margin: "-18% 0px -18% 0px",
  });
  const chars = useMemo(() => value.split(""), [value]);

  if (reduce) {
    return <span className={className}>{value}</span>;
  }

  if (!inView) {
    return (
      <span ref={ref} className={className} aria-label={value}>
        {value}
      </span>
    );
  }

  return (
    <span ref={ref} className={className} aria-label={value}>
      <span aria-hidden className="inline-flex items-baseline">
        {chars.map((ch, i) => {
          if (ch < "0" || ch > "9") {
            return <span key={`s${chars.length - 1 - i}-${ch}`}>{ch}</span>;
          }
          const digit = Number(ch);
          const place = chars.length - 1 - i; // 0 = units column
          return (
            <span
              key={`d${place}`}
              className="relative inline-block h-[1em] w-[0.58em] overflow-hidden align-baseline"
            >
              <motion.span
                className="flex flex-col"
                initial={{ y: "0em" }}
                animate={{ y: `${-digit}em` }}
                transition={{
                  type: "spring",
                  stiffness: 110,
                  damping: 20,
                  delay: 0.15 + place * 0.05,
                }}
              >
                {["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
                  <span key={d} className="block h-[1em] text-center leading-[1em]">
                    {d}
                  </span>
                ))}
              </motion.span>
            </span>
          );
        })}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
