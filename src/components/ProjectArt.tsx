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

type Props = { project: Project; seed: number; className?: string };

/**
 * Card / header artwork: a drawn forest scene, or the project's own image if it has one.
 * Memoised because the slideshow re-renders on every frame of a drag, and each scene is a
 * few dozen trees.
 */
export const ProjectArt = memo(function ProjectArt({ project, seed, className = '' }: Props) {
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

  if (project.image) {
    return (
      <div className={`art ${className}`}>
        <img className="art__img" src={`${import.meta.env.BASE_URL}${project.image}`} alt="" />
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
