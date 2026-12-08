import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import portrait from '../assets/profile.webp';
import { profile } from '../data/profile';
import { scrollToSection } from '../lib/motion';
import { Forest, type ForestLayer } from './Forest';

const LAYERS: ForestLayer[] = [
  { color: '#d3d6c4', count: 34, height: [20, 34], base: 34 },
  { color: '#b4bfa8', count: 28, height: [24, 40], base: 25 },
  { color: '#8ca08b', count: 22, height: [28, 46], base: 16 },
  { color: '#5d7865', count: 17, height: [32, 54], base: 8 },
  { color: 'var(--forest)', count: 12, height: [40, 68], base: 3, sway: true },
];

const Letters = ({ text, offset = 0 }: { text: string; offset?: number }) => (
  <>
    {text.split('').map((ch, i) => (
      <span key={i} className="hero__letter" style={{ '--i': i + offset } as CSSProperties}>
        {ch}
      </span>
    ))}
  </>
);

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [away, setAway] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  /* The ripple runs while any of the hero is on screen and holds still once it has scrolled away. */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setAway(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onMove = (e: PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--px', String((e.clientX - r.left) / r.width - 0.5));
    el.style.setProperty('--py', String((e.clientY - r.top) / r.height - 0.5));
  };

  return (
    <section ref={ref} id="top" className={`hero ${ready ? 'is-ready' : ''} ${away ? 'is-away' : ''}`} onPointerMove={onMove}>
      <div className="hero__content">
        <p className="eyebrow hero__eyebrow">
          <span>Software Engineer</span>
          <span>UT Dallas</span>
        </p>
        <h1 className="hero__title" aria-label={`${profile.firstName} ${profile.lastName}`}>
          <span className="hero__line hero__line--bold" aria-hidden="true">
            <Letters text={profile.firstName} />
          </span>
          <span className="hero__line" aria-hidden="true">
            <Letters text={profile.lastName} offset={profile.firstName.length} />
          </span>
        </h1>
        <div className="hero__actions">
          <button className="btn btn--solid" onClick={() => scrollToSection('projects')}>
            View projects
          </button>
          <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
            Résumé
          </a>
        </div>
      </div>

      <div className="hero__ground" data-surface="forest">
        <div className="hero__forest">
          <span className="hero__sun">
            <img
              className="hero__portrait"
              src={portrait}
              alt={`Portrait of ${profile.firstName} ${profile.lastName}`}
              width={640}
              height={640}
              decoding="async"
            />
          </span>
          <Forest layers={LAYERS} seed={7} parallax />
        </div>
        <p className="hero__sub">
          <span>Software engineer &amp; M.S. Computer Science candidate at UT Dallas.</span>{' '}
          <span>I build production systems that are multi-tenant, secure, and quietly reliable.</span>
        </p>
        <p className="hero__now">
          <i /> Currently building <strong>{profile.nowBuilding}</strong>
        </p>
      </div>
    </section>
  );
}
