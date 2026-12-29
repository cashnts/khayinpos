import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

/*
 * Digit-by-digit price reveal (odometer style).
 *
 * Each digit sits in its own fixed-width column that rolls from 0 up to
 * the target digit. Columns are keyed by place value (units, tens, …),
 * so when a price grows a digit (9,000 → 10,000) existing columns keep
 * their identity and the new leading column rolls in from 0.
 * Non-digit characters ($ , . Ks) render statically.
 *
 * `active` gates the animation: while false the plain value is shown,
 * and the columns only roll in once the section is on screen.
 * Reduced-motion users always get the plain value.
 */
export default function DigitRoll({
  value,
  active = true,
  className,
}: {
  value: string;
  active?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const chars = useMemo(() => value.split(""), [value]);

  if (reduce || !active) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span className={className} aria-label={value}>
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
                  delay: place * 0.03,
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
