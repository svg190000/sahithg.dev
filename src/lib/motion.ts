import { useEffect, useRef, useState } from 'react';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

/** Calls `cb` once per animation frame while the page scrolls or resizes. */
export function useScrollFrame(cb: () => void) {
  const ref = useRef(cb);
  ref.current = cb;

  useEffect(() => {
    let frame = 0;
    const tick = () => {
      frame = 0;
      ref.current();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
}

/**
 * Reveals work a section at a time. Everything inside a section fades in together, the moment the
 * section begins to enter the screen (its top edge crosses this fraction of the viewport's height),
 * rather than piece by piece as each element drifts into view. Raise it to reveal sooner, lower it
 * to reveal later.
 */
const REVEAL_LINE = 0.85;

type Pending = { gate: Element; fire: () => void };
const pending = new Set<Pending>();
let watching = false;
let frame = 0;

function sweep() {
  frame = 0;
  const line = window.innerHeight * REVEAL_LINE;
  // at the very bottom of the page a short last section may never reach the line
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  for (const p of [...pending]) {
    const top = p.gate.getBoundingClientRect().top;
    if (top <= line || (atEnd && top < window.innerHeight)) {
      pending.delete(p);
      p.fire();
    }
  }
  if (!pending.size && watching) {
    watching = false;
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
  }
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(sweep);
}

function watch(p: Pending) {
  pending.add(p);
  if (!watching) {
    watching = true;
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
  }
  schedule();
}

/**
 * Becomes true once, when the section holding the element has scrolled up to the reveal line
 * (see REVEAL_LINE). An element outside any section is judged by its own top edge.
 */
export function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const p: Pending = { gate: el.closest('section') ?? el, fire: () => setInView(true) };
    watch(p);
    return () => {
      pending.delete(p);
    };
  }, [inView]);

  return [ref, inView] as const;
}
