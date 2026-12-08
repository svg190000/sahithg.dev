import { useEffect, useRef } from 'react';
import portrait from '../assets/profile.webp';
import { clamp, prefersReducedMotion } from '../lib/motion';

/** Below this width the bento stacks and there is no gutter to land in, so the photo stays put. */
const FLIGHT_QUERY = '(min-width: 861px)';
/**
 * How far the flight trails the scroll, in seconds: it closes about 63% of the gap in this time,
 * so a flick of the wheel becomes a glide rather than a jump.
 */
const LAG = 0.4;
/**
 * How far into the flight the quote slides over to make room for the photo. It slides on its own
 * clock (a CSS transition), not the scroll's, so it is as smooth at any scrolling speed.
 */
const ROOM_AT = 0.3;

type Box = { x: number; y: number; w: number; h: number };

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpBox = (a: Box, b: Box, t: number): Box => ({
  x: lerp(a.x, b.x, t),
  y: lerp(a.y, b.y, t),
  w: lerp(a.w, b.w, t),
  h: lerp(a.h, b.h, t),
});
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/* oat (the hero's ring) to the cards' paper */
const RING = [239, 231, 218];
const PAPER = [246, 240, 229];

type State = 'hero' | 'flying' | 'landed' | 'still' | 'off';

/**
 * The hero portrait's trip into About. While the page scrolls from the top to the point where the
 * About portrait sits mid-screen, a copy glides straight from the sun to its inset in the quote
 * card, its frame turning from the hero's ringed circle into the inset's ruled square on the way.
 * It follows the scroll with a lag (see LAG), easing after it.
 * The two real portraits hand over to it at either end, so it is only ever on screen in between.
 * `data-portrait` on <html> says which of the three is showing.
 */
export function PortraitFlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const set = (s: State) => {
      if (root.dataset.portrait !== s) root.dataset.portrait = s;
    };

    let shown: number | null = null;
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      frame = 0;
      const flier = ref.current;
      const from = document.querySelector<HTMLElement>('.hero__portrait');
      const to = document.querySelector<HTMLElement>('.about__portrait');
      const quote = to?.parentElement;
      if (!flier || !from || !to || !quote) return;
      // whether the quote has slid over to make room for the photo (see .quote-card__text)
      const makeRoom = (open: boolean) => {
        if (open) delete quote.dataset.room;
        else quote.dataset.room = 'closed';
      };

      if (!window.matchMedia(FLIGHT_QUERY).matches) return makeRoom(true), set('off');
      if (prefersReducedMotion()) return makeRoom(true), set('still');

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const a = from.getBoundingClientRect();
      const b = to.getBoundingClientRect();

      // landed once the About portrait's centre reaches the middle of the screen
      const landAt = window.scrollY + b.top + b.height / 2 - vh / 2;
      const target = landAt > 0 ? clamp(window.scrollY / landAt) : 1;

      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      shown = shown === null ? target : shown + (target - shown) * (1 - Math.exp(-dt / LAG));
      if (Math.abs(target - shown) < 0.001) shown = target;
      else frame = requestAnimationFrame(tick);
      if (!frame) last = 0;

      const p = shown;
      makeRoom(p >= ROOM_AT);
      if (p <= 0.002) return set('hero');
      if (p >= 0.998) return set('landed');

      // In page coordinates, not the screen's: the flier is absolutely positioned on the page, so at
      // either end, resting on the hero or the quote card, the browser scrolls it with them itself.
      // Placed from the screen, it would trail them by a frame whenever the page is scrolled fast.
      const sx = window.scrollX;
      const sy = window.scrollY;
      // the hero's ring is a box-shadow outside the photo; the flier draws it as its own padding
      const ring = clamp(vw * 0.004, 4, 6);
      const start: Box = { x: sx + a.left - ring, y: sy + a.top - ring, w: a.width + ring * 2, h: a.height + ring * 2 };
      const end: Box = { x: sx + b.left, y: sy + b.top, w: b.width, h: b.height };
      const t = easeInOut(p);
      const box = lerpBox(start, end, t);
      // the frame changes over the second half, as it nears the card
      const land = easeInOut(clamp((p - 0.35) / 0.65));

      const pad = lerp(ring - 1, 0, land);
      const radius = lerp(Math.min(box.w, box.h) / 2, 2, land);
      const paper = RING.map((c, i) => Math.round(lerp(c, PAPER[i], land))).join(',');
      const lifted = Math.sin(Math.PI * p);

      const s = flier.style;
      s.width = `${box.w}px`;
      s.height = `${box.h}px`;
      s.transform = `translate3d(${box.x}px, ${box.y}px, 0)`;
      s.padding = `${pad}px`;
      s.borderRadius = `${radius}px`;
      s.backgroundColor = `rgb(${paper})`;
      s.borderColor = `rgba(30, 58, 43, ${0.18 * land})`;
      // the lift's shadow, giving way to the cards' as it lands
      s.boxShadow =
        `7px 7px 0 -1px rgba(30, 58, 43, ${0.1 * land}), ` +
        `0 24px 40px -28px rgba(20, 42, 31, ${0.45 * land}), ` +
        `0 ${30 * lifted}px ${50 * lifted}px -${18 * lifted}px rgba(20, 42, 31, ${0.45 * lifted})`;
      s.setProperty('--inner-radius', `${Math.max(1, radius - pad)}px`);
      set('flying');
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      delete root.dataset.portrait;
    };
  }, []);

  return (
    <div ref={ref} className="portrait-flight" aria-hidden="true">
      <img src={portrait} alt="" />
    </div>
  );
}
