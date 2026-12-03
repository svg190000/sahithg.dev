import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Resets scroll on route changes, or jumps to a section passed via router state. */
export function ScrollManager() {
  const { pathname, state } = useLocation();
  const target = (state as { scrollTo?: string } | null)?.scrollTo;

  useEffect(() => {
    if (!target) {
      window.scrollTo(0, 0);
      return;
    }
    // Wait two frames so the home page has laid out before jumping to the section.
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView());
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [pathname, target]);

  return null;
}
