import { memo, type CSSProperties } from 'react';

export type TreeVariant =
  | 'spruce'
  | 'fir'
  | 'cypress'
  | 'poplar'
  | 'birch'
  | 'aspen'
  | 'oak'
  | 'elm'
  | 'linden'
  | 'willow'
  | 'bonsai'
  | 'bare'
  | 'cherry'
  | 'maple';

/**
 * Width over height of each cutout. The art is cropped tight to the tree, so this is what
 * gives a variant its shape when only a height is set, and what stands a row on one baseline.
 */
const RATIO: Record<TreeVariant, number> = {
  spruce: 0.59,
  fir: 0.58,
  cypress: 0.392,
  poplar: 0.552,
  birch: 0.561,
  aspen: 0.664,
  oak: 0.826,
  elm: 0.791,
  linden: 0.59,
  willow: 0.839,
  bonsai: 0.916,
  bare: 0.496,
  cherry: 0.833,
  maple: 0.737,
};

/**
 * Trees are a flat colour showing through the artwork's alpha rather than the artwork
 * itself, so one set of cutouts serves every palette on the site: the hero's depth
 * gradient, the tomato project cards, the highlighted milestone. These masks are the alpha
 * channel on its own; the full-colour originals live one directory up.
 */
const MASKS = `${import.meta.env.BASE_URL}props/trees/mask`;

export type TreeProps = {
  variant?: TreeVariant;
  /** Any CSS color; defaults to the surrounding text color. */
  color?: string;
  /** Gently rocks the tree from its base. */
  sway?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** A single tree. Size it with CSS `height`; the width follows from the artwork. */
export const Tree = memo(function Tree({
  variant = 'spruce',
  color = 'currentColor',
  sway = false,
  className = '',
  style,
}: TreeProps) {
  const mask = `url("${MASKS}/${variant}.png")`;
  return (
    <span
      className={`tree ${sway ? 'tree--sway' : ''} ${className}`}
      style={{ aspectRatio: RATIO[variant], background: color, maskImage: mask, WebkitMaskImage: mask, ...style }}
      aria-hidden="true"
    />
  );
});
