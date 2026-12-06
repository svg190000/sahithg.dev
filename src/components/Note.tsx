import type { CSSProperties, ReactNode } from 'react';

/**
 * A handwritten aside in the margin, with an arrow back at the card it belongs to. Notes live
 * inside the card's own reveal wrapper, so they sit level with it and appear along with it. They
 * only show on screens wide enough to have a margin to write in (see styles.css).
 */
// Every arrow is drawn from its tail at the top left, so the tail can start right under the words,
// and runs down and to the right to the head.
export const ARROWS = {
  // a hooked curl that drops onto the card
  curl: 'M3 4C20 1 40 9 54 31M54 31l-10-4M54 31l1-11',
  // an S that swings out, back, then down
  swoosh: 'M3 3C26 2 8 22 32 24S54 28 56 38M56 38l3.2-9.5M56 38l-6.6-7.5',
  // a loop-the-loop on the way
  loop: 'M3 3C16 0 30 6 26 16C23 24 12 18 19 10C26 4 40 12 46 22S54 32 58 40M58 40l.6-10M58 40l-8.3-5.5',
  // a nervous squiggle
  squiggle: 'M3 4C9 0 11 11 18 7S29 15 36 11S47 20 54 31M54 31l-.9-11M54 31l-9.9-4.7',
  // quick and straight, with just a bow in it
  dash: 'M4 3C20 10 36 22 50 34M50 34l-5-9.9M50 34l-11-.6',
} as const;

export function Note({
  side,
  top,
  tilt = 0,
  arrow,
  size = 1,
  width = 6.5,
  drift = 0,
  flow = false,
  children,
}: {
  side: 'left' | 'right';
  /** where it stands, as a height down the card; not needed with `flow` */
  top?: string;
  tilt?: number;
  /** omit it for a note that stands alone */
  arrow?: keyof typeof ARROWS;
  /** a multiplier on the handwriting size */
  size?: number;
  /** how wide the words may run, in ems, before wrapping */
  width?: number;
  /** how far out into the spare room of the margin it stands, from 0 (by the card) to 1 */
  drift?: number;
  /** sit in the margin's own flow, under whatever comes before it, rather than at a height */
  flow?: boolean;
  children: ReactNode;
}) {
  return (
    <span
      className={`note note--${side}${flow ? ' note--flow' : ''}`}
      style={
        { '--top': top ?? 'auto', '--tilt': `${tilt}deg`, '--size': size, '--w': width, '--drift': drift } as CSSProperties
      }
      aria-hidden="true"
    >
      <span className="note__text">{children}</span>
      {arrow && (
        <svg className="note__arrow" viewBox="0 0 64 44" fill="none">
          <path d={ARROWS[arrow]} />
        </svg>
      )}
    </span>
  );
}

