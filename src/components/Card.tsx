import type { ComponentPropsWithoutRef, CSSProperties, ElementType } from 'react';

type Props<T extends ElementType> = {
  /** The element to render: a `div` by default, but a `form`, `section`, `a`… when that is what it is. */
  as?: T;
  /** No padding, and anything inside is clipped to the card. For art that should reach the edges. */
  flush?: boolean;
  /** A picture to fill the card with, as a URL. */
  art?: string;
  className?: string;
  style?: CSSProperties;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'flush' | 'art' | 'className' | 'style'>;

/**
 * The site's card: a sheet of paper laid on the page — a shade lighter than it, ruled round with
 * the thin green line, square-cornered, and lifted by a flat offset shadow rather than a blur.
 *
 * It owns only the look. Layout inside it, and how it sits in the page, belong to whoever uses it
 * (pass a `className`). Padding can be changed per use through `--card-pad`.
 */
export function Card<T extends ElementType = 'div'>({
  as,
  flush = false,
  art,
  className = '',
  style,
  children,
  ...rest
}: Props<T>) {
  const Tag: ElementType = as ?? 'div';
  const classes = ['card', flush && 'card--flush', art && 'card--art', className].filter(Boolean).join(' ');
  const merged = (art ? { ...style, '--card-art': `url("${art}")` } : style) as CSSProperties | undefined;
  return (
    <Tag className={classes} style={merged} {...rest}>
      {children}
    </Tag>
  );
}
