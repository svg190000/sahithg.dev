import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { clamp, useScrollFrame } from '../lib/motion';
import { lerp, seeded } from '../lib/random';
import { Tree, type TreeVariant } from './Tree';

export type ForestLayer = {
  color: string;
  count: number;
  /** Tree height range, as a percentage of the forest's height. */
  height: [number, number];
  /** How far above the bottom this row stands (%). A solid band of `color` fills the space below it. */
  base?: number;
  sway?: boolean;
  variants?: TreeVariant[];
};

type Props = {
  /** Ordered back to front. */
  layers: ForestLayer[];
  seed?: number;
  /** Shift back rows slower than front rows as the page scrolls. */
  parallax?: boolean;
  className?: string;
  style?: CSSProperties;
};

/**
 * Weighted by repetition: conifers carry the treeline, broadleaves break it up, and the
 * odd bare or weeping one stops the row reading as a pattern. Cherry and maple are left
 * out on purpose — they are the two whose shapes only make sense in their own colour.
 */
const DEFAULT_VARIANTS: TreeVariant[] = [
  'spruce',
  'spruce',
  'spruce',
  'spruce',
  'fir',
  'fir',
  'fir',
  'cypress',
  'cypress',
  'poplar',
  'poplar',
  'birch',
  'birch',
  'oak',
  'elm',
  'linden',
  'aspen',
  'willow',
  'bonsai',
  'bare',
];

/**
 * Shapes that sprawl far enough sideways to tangle with their neighbours. In a back row
 * that just reads as undergrowth; in the front row it reads as one confused tree.
 */
const SPRAWLING: TreeVariant[] = ['willow'];
const FRONT_VARIANTS = DEFAULT_VARIANTS.filter((v) => !SPRAWLING.includes(v));

/**
 * A narrow screen has the same trees to fit in far less width, which turns a treeline into a
 * thicket. So the rows thin out as the screen narrows: full on a desktop, seven in ten on a
 * tablet, about four in ten on a phone. Fewer, not smaller, so each tree keeps its shape.
 */
function useDensity() {
  const [density, setDensity] = useState(() => densityFor(typeof window === 'undefined' ? 1200 : window.innerWidth));
  useEffect(() => {
    const queries = [window.matchMedia('(max-width: 900px)'), window.matchMedia('(max-width: 600px)')];
    const update = () => setDensity(densityFor(window.innerWidth));
    queries.forEach((q) => q.addEventListener('change', update));
    return () => queries.forEach((q) => q.removeEventListener('change', update));
  }, []);
  return density;
}
const densityFor = (w: number) => (w <= 600 ? 0.4 : w <= 900 ? 0.7 : 1);

/** Rows of drawn trees layered for depth. Fills its positioned parent unless styled otherwise. */
export function Forest({ layers, seed = 1, parallax = false, className = '', style }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const density = useDensity();

  const rows = useMemo(
    () =>
      layers.map((layer, li) => {
        const rand = seeded(seed * 1009 + li * 131);
        const variants = layer.variants ?? (li === layers.length - 1 ? FRONT_VARIANTS : DEFAULT_VARIANTS);
        const count = Math.max(4, Math.round(layer.count * density));
        const slot = 108 / count;
        return Array.from({ length: count }, (_, i) => ({
          x: -4 + slot * i + slot * lerp(0.1, 0.9, rand()),
          h: lerp(layer.height[0], layer.height[1], rand()),
          variant: variants[Math.floor(rand() * variants.length)],
          /* Mirroring half of them doubles the apparent variety for nothing. */
          flip: rand() < 0.5,
          delay: -rand() * 8,
        }));
      }),
    [layers, seed, density],
  );

  useScrollFrame(() => {
    if (!parallax || !ref.current) return;
    const host = ref.current.closest('section') ?? ref.current.parentElement;
    const top = host?.getBoundingClientRect().top ?? 0;
    ref.current.style.setProperty('--sy', String(clamp(-top, 0, 3000) * 0.05));
  });

  return (
    <div ref={ref} className={`forest ${className}`} style={style} aria-hidden="true">
      {layers.map((layer, li) => (
        <div
          key={li}
          className="forest__layer"
          style={{ color: layer.color, '--depth': layers.length - 1 - li } as CSSProperties}
        >
          {layer.base ? <span className="forest__ground" style={{ height: `${layer.base + 0.6}%` }} /> : null}
          {rows[li].map((t, i) => (
            <Tree
              key={i}
              variant={t.variant}
              sway={layer.sway}
              className="forest__tree"
              style={{
                left: `${t.x}%`,
                bottom: `${layer.base ?? 0}%`,
                height: `${t.h}%`,
                scale: t.flip ? '-1 1' : undefined,
                animationDelay: `${t.delay}s`,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

/** A two-row treeline that sits on top of a forest-colored section, rising into the section above. */
export function Treeline({ seed = 3, back = 'var(--sage)' }: { seed?: number; back?: string }) {
  const layers = useMemo<ForestLayer[]>(
    () => [
      { color: back, count: 30, height: [38, 72] },
      { color: 'var(--forest)', count: 22, height: [52, 100], base: 3, sway: true },
    ],
    [back],
  );
  return <Forest layers={layers} seed={seed} className="treeline" />;
}
