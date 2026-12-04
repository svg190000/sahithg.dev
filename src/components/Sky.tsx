import { BIRD } from '../lib/bird';

/**
 * The sky over the About trees: a red sun, and the cursor's V of birds flying towards it.
 * Drawn in a 100 × 165 box that scales with the card (1 unit = 1% of its width), so the
 * composition never changes, only its size.
 *
 * The V is the cursor's, laid out the same way (a leader, then pairs trailing back and out at
 * right angles to the heading) with one more rank than the cursor has, and the whole thing
 * tipped up so it is climbing as it goes.
 */
const TILT = -16; // degrees; the heading, measured from "right", negative being up
const TIP = { x: 50, y: 74 };
const RANKS = [
  { back: 0, side: 0, opacity: 0.9 },
  { back: 13, side: 7.5, opacity: 0.85 },
  { back: 26, side: 15, opacity: 0.65 },
  { back: 39, side: 22.5, opacity: 0.5 },
];
const SCALE = 0.36;

const rad = (TILT * Math.PI) / 180;
const fwd = { x: Math.cos(rad), y: Math.sin(rad) };

const birds = RANKS.flatMap((r, rank) =>
  (r.side === 0 ? [0] : [-1, 1]).map((s) => ({
    key: `${rank}${s}`,
    // the same placement as the cursor's flock
    x: TIP.x - fwd.x * r.back - fwd.y * r.side * s,
    y: TIP.y - fwd.y * r.back + fwd.x * r.side * s,
    opacity: r.opacity,
    // one wingbeat out of step with the next, so the V ripples rather than blinks
    delay: -(rank * 0.28 + (s === 1 ? 0.12 : 0)),
  })),
);

export function Sky() {
  return (
    <svg className="sky" viewBox="0 0 100 165" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle className="sky__halo sky__halo--outer" cx="74" cy="72" r="24" />
      <circle className="sky__halo" cx="74" cy="72" r="19.5" />
      <circle className="sky__sun" cx="74" cy="72" r="15" />
      <g className="sky__flock">
        {birds.map((b) => (
          // placed and turned to the heading; the glyph points up, so +90° sends it right
          <g
            key={b.key}
            transform={`translate(${b.x.toFixed(2)} ${b.y.toFixed(2)}) rotate(${TILT + 90}) scale(${SCALE}) translate(-12 -7)`}
          >
            <path className="sky__bird" d={BIRD} style={{ opacity: b.opacity, animationDelay: `${b.delay}s` }} />
          </g>
        ))}
      </g>
    </svg>
  );
}
