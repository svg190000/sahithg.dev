import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { projects, statusClass } from '../data/projects';
import { Treeline } from './Forest';
import { Metric } from './Metric';
import { ProjectArt } from './ProjectArt';
import { Reveal } from './Reveal';
import { SectionTitle } from './SectionTitle';
import { Tree } from './Tree';

const COUNT = projects.length;

/** Which project is showing, for an index that is free to run past either end. */
const wrap = (i: number) => ((i % COUNT) + COUNT) % COUNT;

/**
 * Where a slide sits relative to the one on screen, in slide widths, always by the shorter
 * way round. This is what makes the ends meet: leaving the last project walks the first one
 * in from the right rather than rewinding the whole row.
 */
const slotOf = (i: number, active: number) => {
  const d = wrap(i - active);
  return d > COUNT / 2 ? d - COUNT : d;
};

/** Fraction of a slide you have to drag before letting go carries you on. */
const FLICK = 0.15;

/** Pixels of travel allowed before a press stops being a click and becomes a drag. */
const SLOP = 4;

/** How long a slide is given to arrive before its scene is allowed to come to life. */
const SETTLE_MS = 800;

export function Projects() {
  /* `from` is the step we just left, so a slide that wrapped can be told to teleport. */
  const [{ index, from }, setSlide] = useState({ index: 0, from: 0 });
  const [drag, setDrag] = useState(0);
  const held = useRef(false);
  const startX = useRef(0);
  const span = useRef(1);
  const moved = useRef(false);

  const active = wrap(index);
  const was = wrap(from);
  const go = (next: number) => setSlide(({ index: i }) => ({ index: next, from: i }));

  /* Nothing in the artwork stirs until the slide carrying it has come to rest. */
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    setSettled(false);
    const t = window.setTimeout(() => setSettled(true), SETTLE_MS);
    return () => window.clearTimeout(t);
  }, [index]);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    /* Touch only. On a desktop the arrow and the dots are the way through, and swiping a
       mouse across a column of text should go on selecting it. */
    if (e.pointerType === 'mouse') return;
    held.current = true;
    moved.current = false;
    startX.current = e.clientX;
    span.current = e.currentTarget.clientWidth || 1;
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!held.current) return;
    const d = (e.clientX - startX.current) / span.current;
    if (!moved.current) {
      if (Math.abs(d) * span.current <= SLOP) return;
      moved.current = true;
      /* Capture only now it is a drag: holding the pointer from the start would send the
         release here instead of to whatever was pressed, and a plain click would be lost. */
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setDrag(d);
  };

  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!held.current) return;
    held.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDrag(0);
    if (Math.abs(drag) > FLICK) go(index + (drag < 0 ? 1 : -1));
  };

  return (
    <section className="projects" id="projects">
      <Treeline seed={11} />
      <div className="container">
        <SectionTitle index="02" label="Projects" title="Things I’ve built." />

        <Reveal variant="fade">
          <div
            className={`slides ${drag !== 0 ? 'is-dragging' : ''}`}
            role="group"
            aria-roledescription="carousel"
            aria-label="Projects"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
              e.preventDefault();
              go(index + (e.key === 'ArrowRight' ? 1 : -1));
            }}
          >
            <div
              className="slides__view"
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onClickCapture={(e) => {
                if (!moved.current) return;
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <ol className="slides__track">
                {projects.map((p, i) => {
                  const slot = slotOf(i, active);
                  /* It came round the back way, so cut across instead of flying past. */
                  const teleport = Math.abs(slot - slotOf(i, was)) > 1;
                  const showing = slot === 0;
                  return (
                    <li
                      key={p.slug}
                      className={`slide ${showing ? 'is-active' : ''} ${
                        showing && settled && drag === 0 ? 'is-settled' : ''
                      } ${teleport ? 'is-teleporting' : ''}`}
                      style={{ '--slot': slot + drag } as CSSProperties}
                      aria-hidden={!showing}
                    >
                      {/* A second way into the same page, for people who click the picture. */}
                      <Link
                        to={`/work/${p.slug}`}
                        className="slide__art"
                        tabIndex={-1}
                        aria-hidden="true"
                        draggable={false}
                      >
                        <ProjectArt project={p} seed={i + 1} />
                      </Link>
                      <div className="slide__body">
                        <p className="slide__meta">
                          <span>{String(i + 1).padStart(2, '0')}</span>
                          <span>{p.category}</span>
                          <span className={statusClass(p.status)}>{p.status}</span>
                        </p>
                        <h3>{p.title}</h3>
                        <p className="slide__subtitle">{p.subtitle}</p>
                        <p className="slide__summary">{p.summary}</p>
                        <ul className="slide__points">
                          {p.highlights.slice(0, 3).map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                        <Metric metric={p.metric} />
                        <Link
                          to={`/work/${p.slug}`}
                          className="btn slide__cta"
                          tabIndex={showing ? undefined : -1}
                          draggable={false}
                        >
                          View project →
                        </Link>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* A row with no ends only needs one way on. */}
            <button
              type="button"
              className="slides__next"
              aria-label="Next project"
              onClick={() => go(index + 1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 3l9 9-9 9" />
              </svg>
            </button>

            <div className="slides__dots">
              {projects.map((p, i) => (
                <button
                  key={p.slug}
                  type="button"
                  className={`slides__dot ${i === active ? 'is-active' : ''}`}
                  aria-label={p.title}
                  aria-current={i === active}
                  onClick={() => go(index + slotOf(i, active))}
                >
                  <i />
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <p className="projects__soon">
          <Tree variant="fir" color="var(--sage)" />
          More projects are still growing
        </p>
      </div>
    </section>
  );
}
