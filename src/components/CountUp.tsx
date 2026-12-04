import { useEffect, useState } from 'react';
import { prefersReducedMotion, useInView } from '../lib/motion';

type Props = {
  to: number;
  /** Start somewhere other than zero, for numbers (a year, say) that read oddly counted from nothing. */
  from?: number;
  /** Pad with leading zeros to this many digits: 4 → "04". */
  digits?: number;
  suffix?: string;
  duration?: number;
};

const easeOut = (t: number) => 1 - (1 - t) ** 3;

/** A number that counts up the first time it scrolls into view. */
export function CountUp({ to, from = 0, digits = 0, suffix = '', duration = 1300 }: Props) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.6);
  const [n, setN] = useState(from);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setN(to);
      return;
    }
    let frame = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      setN(Math.round(from + (to - from) * easeOut(t)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, from, to, duration]);

  // Assistive tech gets the final number throughout; the count itself is decoration.
  return (
    <span ref={ref}>
      <span className="sr-only">
        {String(to).padStart(digits, '0')}
        {suffix}
      </span>
      <span aria-hidden="true">
        {String(n).padStart(digits, '0')}
        {suffix}
      </span>
    </span>
  );
}
