import { useEffect, useRef, useState } from 'react';

function parseRgb(value: string) {
  const m = value.match(/[\d.]+/g);
  if (!m || m.length < 3) return null;
  const [r, g, b, a = 1] = m.map(Number);
  return a === 0 ? null : { r, g, b };
}

function isRed(value: string) {
  const c = parseRgb(value);
  return Boolean(c && c.r > 150 && c.r - c.g > 80 && c.r - c.b > 90);
}

function hasOwnText(el: Element) {
  return Array.from(el.childNodes).some((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim());
}

/** How an element paints red, if it does: its fill, its background, or its own text. */
function redPaint(el: Element) {
  const style = getComputedStyle(el);
  if (el instanceof SVGGeometryElement) return isRed(style.fill);
  return isRed(style.backgroundColor) || (hasOwnText(el) && isRed(style.color));
}

/** The hovered element's live colors, so hover states that turn red are caught. */
function hoveredIsRed(target: Element) {
  if (hasOwnText(target) && isRed(getComputedStyle(target).color)) return true;
  for (let el: Element | null = target; el && el !== document.body; el = el.parentElement) {
    const style = getComputedStyle(el);
    if (el instanceof SVGElement && !(el instanceof SVGSVGElement)) {
      if (parseRgb(style.fill)) return isRed(style.fill);
      continue;
    }
    if (parseRgb(style.backgroundColor)) return isRed(style.backgroundColor);
  }
  return false;
}

function contains(el: Element, x: number, y: number) {
  if (el instanceof SVGGeometryElement) {
    const m = el.getScreenCTM();
    return Boolean(m && el.isPointInFill(new DOMPoint(x, y).matrixTransform(m.inverse())));
  }
  const round = getComputedStyle(el).borderRadius === '50%';
  return Array.from(el.getClientRects()).some((r) => {
    if (x < r.left || x > r.right || y < r.top || y > r.bottom) return false;
    if (!round) return true;
    const dx = (x - r.left) / r.width - 0.5;
    const dy = (y - r.top) / r.height - 0.5;
    return dx * dx + dy * dy <= 0.25;
  });
}

/** Whether an opaque non-red surface between the hovered element and `el` hides it. */
function covered(el: Element, top: Element) {
  for (let node: Element | null = top; node && !node.contains(el); node = node.parentElement) {
    if (parseRgb(getComputedStyle(node).backgroundColor)) return true;
  }
  return false;
}

/**
 * The shortest signed way round from one bearing to another, in degrees. Written the long
 * way because `%` keeps the sign of its left operand, which breaks a plain `+ 540` wrap
 * once the heading has wound past a full turn.
 */
function turnBetween(from: number, to: number) {
  return ((((to - from) % 360) + 540) % 360) - 180;
}

/** A solid bird: wings arcing outwards to a point, tail trailing below. It flies "up". */
const BIRD =
  'M1.2 1.4 C5.8 3 8.6 7 12 12.8 C15.4 7 18.2 3 22.8 1.4 C18.2 1.6 15.4 4.2 12 8.6 C8.6 4.2 5.8 1.6 1.2 1.4 Z';

/** How far behind the pointer the pair flies, how fast they close in, and how fast they turn. */
const TRAIL = 26;
const EASE = 0.18;
const TURN_EASE = 0.2;

/**
 * Every bird rides one shared flight path: `back` along it, `side` out at right angles.
 * The two ranks are collinear with the dot, so the pointer sits at the point of the V.
 */
const FLOCK = [
  { key: 'near-left', back: 0, side: -15, far: false },
  { key: 'near-right', back: 0, side: 15, far: false },
  { key: 'far-left', back: 26, side: -30, far: true },
  { key: 'far-right', back: 26, side: 30, far: true },
];

/**
 * Once the pointer rests this long, the bird drifts back to its perch below it, still
 * leaning up to PERCH_LEAN degrees towards wherever it was last headed.
 */
const PERCH_DELAY = 420;
const PERCH_ANGLE = -90;
const PERCH_LEAN = 20;
const PERCH_TURN_EASE = 0.09;

/**
 * And once they have been perched a while, the whole flock fades out rather than sitting
 * on top of whatever you stopped to read. Long enough after PERCH_DELAY that they are
 * settled before they go; the next flick of the mouse brings them straight back.
 */
const REST_DELAY = 2000;

/**
 * A small dot that replaces the system pointer, with a V of birds flying after it.
 * The dot flips to oat over anything red; the birds just follow its lead.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const birdRefs = useRef<(SVGSVGElement | null)[]>([]);
  const [enabled] = useState(() => window.matchMedia('(hover: hover) and (pointer: fine)').matches);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add('has-cursor');

    let reds: Element[] = [];
    const collect = () => {
      reds = Array.from(document.querySelectorAll('body *')).filter(
        (el) => !el.closest('.cursor-dot, .cursor-bird') && redPaint(el),
      );
    };
    collect();

    let collectTimer = 0;
    const observer = new MutationObserver(() => {
      clearTimeout(collectTimer);
      collectTimer = window.setTimeout(collect, 150);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    const point = { x: -1, y: -1 };
    /** The midpoint of the pair. Each bird hangs off it at right angles to the heading. */
    const lead = { x: -1, y: -1 };
    /** Heading in degrees, pointing from the pair towards the pointer. Starts flying up. */
    let angle = PERCH_ANGLE;
    let target: Element | null = null;
    let frame = 0;
    let perching = true;
    let perchAngle = PERCH_ANGLE;
    let perchTimer = 0;
    let restTimer = 0;

    const isRedAt = (x: number, y: number, top: Element) =>
      hoveredIsRed(top) || reds.some((el) => el.isConnected && contains(el, x, y) && !covered(el, top));

    const tick = () => {
      frame = 0;
      const dot = dotRef.current;
      if (!dot || !target) return;
      const red = isRedAt(point.x, point.y, target);
      dot.classList.toggle('is-on-red', red);

      /* Turn to face the pointer — or back to the perch once it rests — the short way round. */
      let turn = 0;
      if (perching || Math.hypot(point.x - lead.x, point.y - lead.y) > 1) {
        const want = perching ? perchAngle : (Math.atan2(point.y - lead.y, point.x - lead.x) * 180) / Math.PI;
        turn = turnBetween(angle, want);
        angle = turnBetween(0, angle + turn * (perching ? PERCH_TURN_EASE : TURN_EASE));
      }

      /* Settle one trail-length behind the pointer, along that same heading. */
      const rad = (angle * Math.PI) / 180;
      const dx = point.x - Math.cos(rad) * TRAIL - lead.x;
      const dy = point.y - Math.sin(rad) * TRAIL - lead.y;
      lead.x += dx * EASE;
      lead.y += dy * EASE;

      const fwdX = Math.cos(rad);
      const fwdY = Math.sin(rad);
      FLOCK.forEach((spot, i) => {
        const el = birdRefs.current[i];
        if (!el) return;
        const x = lead.x - fwdX * spot.back - fwdY * spot.side;
        const y = lead.y - fwdY * spot.back + fwdX * spot.side;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle + 90}deg)`;
        el.classList.toggle('is-on-red', red);
      });

      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1 || Math.abs(turn) > 0.2) schedule();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      root.classList.add('cursor-moved');
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      if (lead.x < 0) {
        lead.x = e.clientX;
        lead.y = e.clientY + TRAIL;
      }
      point.x = e.clientX;
      point.y = e.clientY;
      target = e.target as Element | null;
      perching = false;
      clearTimeout(perchTimer);
      perchTimer = window.setTimeout(() => {
        perching = true;
        /* Only the sideways part of the last heading leans the perch; up and down read as level. */
        perchAngle = PERCH_ANGLE + PERCH_LEAN * Math.cos((angle * Math.PI) / 180);
        schedule();
      }, PERCH_DELAY);

      root.classList.remove('cursor-rested');
      clearTimeout(restTimer);
      restTimer = window.setTimeout(() => root.classList.add('cursor-rested'), REST_DELAY);

      schedule();
    };
    const onScroll = () => {
      if (point.x < 0) return;
      target = document.elementFromPoint(point.x, point.y);
      schedule();
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('transitionend', schedule);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(collectTimer);
      clearTimeout(perchTimer);
      clearTimeout(restTimer);
      observer.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('transitionend', schedule);
      root.classList.remove('has-cursor', 'cursor-rested');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {FLOCK.map((spot, i) => (
        <svg
          key={spot.key}
          ref={(el) => {
            birdRefs.current[i] = el;
          }}
          className={`cursor-bird ${spot.far ? 'cursor-bird--far' : ''}`}
          viewBox="0 0 24 14"
          aria-hidden="true"
        >
          <path className="cursor-bird__line" d={BIRD} />
        </svg>
      ))}
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
