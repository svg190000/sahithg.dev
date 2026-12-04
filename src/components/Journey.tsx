import { useLayoutEffect, useMemo, useState, type CSSProperties } from 'react';
import { timeline } from '../data/profile';
import { useInView } from '../lib/motion';
import { Card } from './Card';
import { SectionTitle } from './SectionTitle';

/** Below this the tree stands on its side: a trunk down the left edge, cards to its right. */
const NARROW = '(max-width: 900px)';
/** How far down a card its branch meets it when the trunk runs down the page, in px. */
const BRANCH_Y = 46;
/** How far the trunk leans toward the side a branch leaves from, in px. */
const LEAN = 5;
/** How wide a card is on the wide layout, in twentieths of the row. */
const SPAN = 6;
const COLS = 20;
/** The trunk takes this long to grow across, in seconds; everything else is timed from it. */
const GROW = 1.6;

type Node = {
  /** where the branch leaves the trunk */
  x: number;
  y: number;
  /** where it meets its card */
  ex: number;
  ey: number;
};
type Geometry = {
  w: number;
  h: number;
  /** the trunk grows along the page's height instead of its width */
  vertical: boolean;
  start: { x: number; y: number };
  nodes: Node[];
};

const lastSolid = timeline.reduce((k, t, i) => (t.state === 'next' ? k : i), 0);

/** A smooth S from one trunk point to the next, along whichever way the trunk is running. */
const seg = (vertical: boolean, px: number, py: number, nx: number, ny: number) => {
  if (vertical) {
    const m = (ny - py) / 2;
    return `C ${px} ${py + m} ${nx} ${ny - m} ${nx} ${ny}`;
  }
  const m = (nx - px) / 2;
  return `C ${px + m} ${py} ${nx - m} ${ny} ${nx} ${ny}`;
};

/** A branch bows a little on its way out, then settles square onto its card. */
const branchPoints = (n: Node, vertical: boolean) => {
  const dx = n.ex - n.x;
  const dy = n.ey - n.y;
  return vertical
    ? ([[n.x, n.y], [n.x + dx * 0.35, n.y - 18], [n.x + dx * 0.7, n.y - 10], [n.ex, n.ey]] as const)
    : ([[n.x, n.y], [n.x + 13, n.y + dy * 0.35], [n.x + 8, n.y + dy * 0.7], [n.ex, n.ey]] as const);
};
const branchPath = (n: Node, vertical: boolean) => {
  const [a, b, c, e] = branchPoints(n, vertical);
  return `M ${a[0]} ${a[1]} C ${b[0]} ${b[1]} ${c[0]} ${c[1]} ${e[0]} ${e[1]}`;
};
/** A point a fraction of the way along a branch, for hanging leaves on it. */
const along = (n: Node, vertical: boolean, t: number) => {
  const [a, b, c, e] = branchPoints(n, vertical);
  const u = 1 - t;
  const f = (i: 0 | 1) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * e[i];
  return { x: f(0), y: f(1) };
};
/** Leaves point out along their branch: one to each side of it. */
const leafAngles = (n: Node, vertical: boolean) => {
  if (vertical) return [-48, 46];
  const up = n.ey < n.y ? -1 : 1;
  return [up * 55, up * 125];
};

/** Which of the twenty columns a card starts in, so it is centred on its branch but never off the row. */
const startColumn = (i: number) => {
  const centre = Math.round(((i + 0.5) * COLS) / timeline.length) + 1;
  return Math.min(Math.max(centre - SPAN / 2, 1), COLS + 1 - SPAN);
};

/**
 * The journey as a tree on its side. The trunk runs left to right with the milestones
 * hung from it above and below, alternately; what is still to come carries on as a dotted
 * line to a bud not yet open. It grows once, all together, when it comes into view.
 */
export function Journey() {
  const [wrap, grown] = useInView<HTMLDivElement>(0.2);
  const [geo, setGeo] = useState<Geometry | null>(null);

  /* Branches have to meet cards wherever the layout puts them, so read the geometry off the page. */
  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => {
      const vertical = window.matchMedia(NARROW).matches;
      const w = el.clientWidth;
      const items = [...el.querySelectorAll<HTMLElement>('.growth__item')];
      /* offsetTop and offsetLeft, not getBoundingClientRect: the cards move while they appear */
      if (vertical) {
        const trunk = 14;
        const nodes = items.map((item, i) => ({
          x: trunk + (i % 2 === 0 ? -1 : 1) * LEAN * 0.6,
          y: item.offsetTop + BRANCH_Y,
          ex: item.offsetLeft,
          ey: item.offsetTop + BRANCH_Y,
        }));
        setGeo({ w, h: el.clientHeight, vertical, start: { x: trunk, y: 0 }, nodes });
        return;
      }
      const spine = el.querySelector<HTMLElement>('.growth__spine');
      const ty = spine ? spine.offsetTop + spine.offsetHeight / 2 : el.clientHeight / 2;
      const nodes = items.map((item, i) => {
        const above = i % 2 === 0;
        const x = ((i + 0.5) / items.length) * w;
        return {
          x,
          y: ty + (above ? -LEAN : LEAN),
          ex: x,
          ey: above ? item.offsetTop + item.offsetHeight : item.offsetTop,
        };
      });
      setGeo({ w, h: el.clientHeight, vertical, start: { x: 0, y: ty }, nodes });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [wrap]);

  const paths = useMemo(() => {
    if (!geo) return null;
    const { vertical, start, nodes } = geo;
    let trunk = `M ${start.x} ${start.y}`;
    let px = start.x;
    let py = start.y;
    nodes.slice(0, lastSolid + 1).forEach((n) => {
      trunk += ` ${seg(vertical, px, py, n.x, n.y)}`;
      px = n.x;
      py = n.y;
    });
    /* from the last grown point on: the tree has not got there yet */
    let to = `M ${px} ${py}`;
    nodes.slice(lastSolid + 1).forEach((n) => {
      to += ` ${seg(vertical, px, py, n.x, n.y)}`;
      px = n.x;
      py = n.y;
    });
    /* how far along the trunk each node is, 0 to 1, so the branches open as it reaches them */
    const end = vertical ? nodes[lastSolid].y : nodes[lastSolid].x;
    const delays = nodes.map((n) => ((vertical ? n.y : n.x) / end) * GROW * 0.85);
    return { trunk, to, delays, hasNext: lastSolid < nodes.length - 1 };
  }, [geo]);

  return (
    <section className="journey" id="journey">
      <div className="container">
        <SectionTitle index="04" label="Journey" title="How I got here." />

        <div className={`growth ${grown ? 'is-grown' : ''}`} ref={wrap} style={{ '--grow': `${GROW}s` } as CSSProperties}>
          {geo && paths && (
            <svg className="growth__svg" width={geo.w} height={geo.h} aria-hidden="true">
              {/* the seed it all started from */}
              <circle className="growth__seed" cx={geo.start.x} cy={geo.start.y} r={6} />
              <path className="growth__trunk" d={paths.trunk} pathLength={1} />
              {paths.hasNext && <path className="growth__to" d={paths.to} />}

              {geo.nodes.map((n, i) => {
                const state = timeline[i].state;
                const up = along(n, geo.vertical, 0.42);
                const down = along(n, geo.vertical, 0.74);
                const [a1, a2] = leafAngles(n, geo.vertical);
                return (
                  <g
                    key={i}
                    className={`growth__node growth__node--${state}`}
                    style={{ '--d': `${paths.delays[i].toFixed(2)}s` } as CSSProperties}
                  >
                    <path
                      className="growth__branch"
                      d={branchPath(n, geo.vertical)}
                      pathLength={state === 'next' ? undefined : 1}
                    />
                    {state !== 'next' && (
                      <>
                        <g transform={`translate(${up.x} ${up.y}) rotate(${a1})`}>
                          <path className="growth__leaf" d="M0 0C6-8 17-8 24 0C17 8 6 8 0 0Z" />
                        </g>
                        <g transform={`translate(${down.x} ${down.y}) rotate(${a2})`}>
                          <path className="growth__leaf growth__leaf--small" d="M0 0C5-6 13-6 18 0C13 6 5 6 0 0Z" />
                        </g>
                      </>
                    )}
                    {state === 'now' && <circle className="growth__ping" cx={n.x} cy={n.y} r={7} />}
                    <circle className="growth__bud" cx={n.x} cy={n.y} r={state === 'done' ? 4 : 7} />
                  </g>
                );
              })}
            </svg>
          )}

          <ol className="growth__items">
            {timeline.map((t, i) => (
              <li
                key={t.title}
                className={`growth__item growth__item--${t.state}`}
                style={{ '--col': startColumn(i), '--d': `${(paths?.delays[i] ?? 0).toFixed(2)}s` } as CSSProperties}
              >
                <Card className="growth__card">
                  <p className="growth__when">
                    {t.when}
                    {t.state !== 'done' && <span className="growth__tag">{t.state === 'now' ? 'Now' : 'Next'}</span>}
                  </p>
                  <h3>{t.title}</h3>
                  <p className="growth__place">{t.place}</p>
                  <p className="growth__note">{t.note}</p>
                </Card>
              </li>
            ))}
            {/* the stretch of page the trunk runs along, between the cards above and below */}
            <li className="growth__spine" aria-hidden="true" />
          </ol>
        </div>
      </div>
    </section>
  );
}
