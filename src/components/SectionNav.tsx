import { useState } from 'react';
import { useScrollFrame } from '../lib/motion';

const SECTIONS = ['top', 'about', 'projects', 'skills', 'journey', 'contact'];
const pad = (n: number) => String(n).padStart(2, '0');

/** True if the given viewport y-coordinate is over a forest-colored section. */
function isDarkAt(y: number) {
  return [...document.querySelectorAll<HTMLElement>('[data-surface="forest"]')].some((el) => {
    const r = el.getBoundingClientRect();
    return r.top <= y && r.bottom >= y;
  });
}

/** A section counter pinned to the bottom-right corner. */
export function SectionNav() {
  const [active, setActive] = useState(0);
  const [dark, setDark] = useState(false);

  useScrollFrame(() => {
    let idx = 0;
    SECTIONS.forEach((id, i) => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.5) idx = i;
    });
    setActive(idx);
    setDark(isDarkAt(window.innerHeight - 40));
  });

  return (
    <p className={`section-count ${dark ? 'is-dark' : ''} ${active === 0 ? 'is-hidden' : ''}`} aria-hidden="true">
      {pad(Math.max(1, active))}
      <small>/ {pad(SECTIONS.length - 1)}</small>
    </p>
  );
}
