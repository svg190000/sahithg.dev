import { useEffect, useRef } from 'react';
import portrait from '../assets/profile.webp';
import { clamp, prefersReducedMotion } from '../lib/motion';

/** Below this width the bento stacks and there is no gutter to land in, so the photo stays put. */
const FLIGHT_QUERY = '(min-width: 861px)';
/**
 * The photo heads for About once About's top has come this far up the screen (it fills this much
 * of it), and back to the hero once it drops below RETURN_AT.
 * The gap between the two keeps it from flickering back and forth at the line.
 */
const LAND_AT = 0.4;
const RETURN_AT = 0.3;
/** How long the trip takes, in seconds, either way. */
const DURATION = 1.2;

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
 * The hero portrait's trip into About. When About comes far enough into view (see LAND_AT), a copy
 * glides straight from the sun to its inset in the quote card, on its own clock rather than the
 * scroll's, its frame turning from the hero's ringed circle into the inset's ruled square on the
 * way; scrolling back up sends it home the same way. The two real portraits hand over to it at
 * either end, so it is only ever on screen in between. `data-portrait` on <html> says which of
 * the three is showing.
 */
export function PortraitFlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const set = (s: State) => {
      if (root.dataset.portrait !== s) root.dataset.portrait = s;
    };

    /** Where the trip is, 0 (on the hero) to 1 (in About), and where it is heading. */
    let p: number | null = null;
    let goal = 0;
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      frame = 0;
      const flier = ref.current;
      const from = document.querySelector<HTMLElement>('.hero__portrait');
      const to = document.querySelector<HTMLElement>('.about__portrait');
      const section = document.getElementById('about');
      const quote = to?.parentElement;
      if (!flier || !from || !to || !section || !quote) return;
      // whether the quote has slid over to make room for the photo (see .quote-card__text)
      const makeRoom = (open: boolean) => {
        if (open) delete quote.dataset.room;
        else quote.dataset.room = 'closed';
      };

      if (!window.matchMedia(FLIGHT_QUERY).matches) return makeRoom(true), set('off');
      if (prefersReducedMotion()) return makeRoom(true), set('still');

      const vh = window.innerHeight;
      // how much of the screen About has come up into, from its top; it stays 1 once About is
      // past, so the photo stays in About as the page goes on down
      const filled = (vh - section.getBoundingClientRect().top) / vh;
      if (filled >= LAND_AT) goal = 1;
      else if (filled < RETURN_AT) goal = 0;

      // the first time through, start where the page already is, without flying
      const dt = p === null ? Infinity : last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
      p = p === null ? goal : goal > p ? Math.min(goal, p + dt / DURATION) : Math.max(goal, p - dt / DURATION);
      last = now;
      if (p !== goal) frame = requestAnimationFrame(tick);
      else last = 0;

      // the quote slides over on its own transition as the photo sets off, and back as it leaves
      makeRoom(goal === 1);
      if (p === 0) return set('hero');
      if (p === 1) return set('landed');

      // In page coordinates, not the screen's: the flier is absolutely positioned on the page, so it
      // scrolls with the hero and the quote card if the page moves while it is on its way.
      const a = from.getBoundingClientRect();
      const b = to.getBoundingClientRect();
      const sx = window.scrollX;
      const sy = window.scrollY;
      // the hero's ring is a box-shadow outside the photo; the flier draws it as its own padding
      const ring = clamp(window.innerWidth * 0.004, 4, 6);
      const start: Box = { x: sx + a.left - ring, y: sy + a.top - ring, w: a.width + ring * 2, h: a.height + ring * 2 };
      const end: Box = { x: sx + b.left, y: sy + b.top, w: b.width, h: b.height };

      const box = lerpBox(start, end, easeInOut(p));
      // the frame changes over the second half, as it nears the card
      const land = easeInOut(clamp((p - 0.35) / 0.65));

      const pad = lerp(ring - 1, 0, land);
      const radius = lerp(Math.min(box.w, box.h) / 2, 2, land);
      const paper = RING.map((c, i) => Math.round(lerp(c, PAPER[i], land))).join(',');
      const lifted = Math.sin(Math.PI * p);

      const st = flier.style;
      st.width = `${box.w}px`;
      st.height = `${box.h}px`;
      st.transform = `translate3d(${box.x}px, ${box.y}px, 0)`;
      st.padding = `${pad}px`;
      st.borderRadius = `${radius}px`;
      st.backgroundColor = `rgb(${paper})`;
      st.borderColor = `rgba(30, 58, 43, ${0.18 * land})`;
      // the lift's shadow, giving way to the cards' as it lands
      st.boxShadow =
        `7px 7px 0 -1px rgba(30, 58, 43, ${0.1 * land}), ` +
        `0 24px 40px -28px rgba(20, 42, 31, ${0.45 * land}), ` +
        `0 ${30 * lifted}px ${50 * lifted}px -${18 * lifted}px rgba(20, 42, 31, ${0.45 * lifted})`;
      st.setProperty('--inner-radius', `${Math.max(1, radius - pad)}px`);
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
