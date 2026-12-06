import { memo, useMemo, type CSSProperties } from 'react';
import type { Project } from '../data/projects';
import { lerp, seeded } from '../lib/random';
import { Forest, type ForestLayer } from './Forest';

type Tone = NonNullable<Project['tone']>;

/**
 * Two scenes, one sun. By day the trees darken towards the viewer against oat milk; by
 * night they are oat milk themselves, washing out into the green as they recede.
 */
const PALETTES: Record<Tone, { bg: string; sun: string; rows: [string, string, string] }> = {
  day: { bg: 'var(--oat-2)', sun: 'var(--tomato)', rows: ['#bfc8b3', '#7f977f', 'var(--forest)'] },
  night: { bg: 'var(--forest-2)', sun: 'var(--tomato)', rows: ['#708171', '#aab0a2', 'var(--oat)'] },
};

/**
 * The four posters, by shape and tone: the picture, its width over height, and where its sun (or
 * moon) sits, as fractions of that width and height, with how wide its glow is.
 */
const POSTERS = {
  landscape: {
    day: { src: 'scenes/forest-landscape-day.webp', ratio: 1774 / 438, sun: { x: 0.508, y: 0.56, size: 0.34 } },
    night: { src: 'scenes/forest-landscape-night.webp', ratio: 1774 / 439, sun: { x: 0.5, y: 0.54, size: 0.34 } },
  },
  portrait: {
    day: { src: 'scenes/forest-portrait-day.webp', ratio: 661 / 1024, sun: { x: 0.49, y: 0.335, size: 0.5 } },
    night: { src: 'scenes/forest-portrait-night.webp', ratio: 661 / 1024, sun: { x: 0.5, y: 0.31, size: 0.42 } },
  },
} as const;

type Props = {
  project: Project;
  seed: number;
  className?: string;
  /**
   * Show one of the posters, in the project's tone, instead of the drawn forest. It comes alive: a
   * slow drift, a glow on the sun, mist passing over the trees. At rest it is held close enough that
   * the whole sun sits in the frame; pointing at it zooms out to show more. See `.art--scene`.
   */
  poster?: 'landscape' | 'portrait';
};

/**
 * Card / header artwork: a drawn forest scene, or the project's own image if it has one.
 * Memoised because the slideshow re-renders on every frame of a drag, and each scene is a
 * few dozen trees.
 */
export const ProjectArt = memo(function ProjectArt({
  project,
  seed,
  className = '',
  poster,
}: Props) {
  const tone = project.tone ?? 'night';
  const palette = PALETTES[tone];

  const { layers, sun } = useMemo(() => {
    const rand = seeded(seed * 7 + 1);
    const layers: ForestLayer[] = [
      { color: palette.rows[0], count: 16, height: [26, 42], base: 30 },
      { color: palette.rows[1], count: 11, height: [32, 52], base: 14 },
      { color: palette.rows[2], count: 7, height: [42, 70], sway: true },
    ];
    const sun = {
      left: `${lerp(18, 72, rand())}%`,
      top: `${lerp(10, 26, rand())}%`,
      width: `${lerp(26, 38, rand())}%`,
    };
    return { layers, sun };
  }, [seed, palette]);

  if (poster) {
    const { src, ratio, sun: spot } = POSTERS[poster][tone];
    const style = {
      '--ar': ratio,
      '--sun-x': `${spot.x * 100}%`,
      '--sun-y': `${spot.y * 100}%`,
      '--sun-size': `${spot.size * 100}%`,
      // a warm sun by day; by night a cool, pale moon and a bluer mist
      '--glow': tone === 'day' ? '255, 176, 128' : '226, 232, 214',
      '--mist': tone === 'day' ? '239, 231, 218' : '150, 176, 182',
    } as CSSProperties;
    return (
      <div className={`art art--scene ${className}`}>
        <div className="art__scene" style={style}>
          <img className="art__pic" src={`${import.meta.env.BASE_URL}${src}`} alt="" />
          <span className="art__glow" />
          <span className="art__mist" />
        </div>
      </div>
    );
  }
  const picture = project.image;
  if (picture) {
    return (
      <div className={`art ${className}`}>
        <img className="art__img" src={`${import.meta.env.BASE_URL}${picture}`} alt="" />
      </div>
    );
  }

  return (
    <div className={`art ${className}`} style={{ background: palette.bg } as CSSProperties}>
      <span className="art__sun" style={{ ...sun, background: palette.sun }} />
      <Forest layers={layers} seed={seed} />
    </div>
  );
});
