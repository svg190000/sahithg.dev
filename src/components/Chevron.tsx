/**
 * A plain > in a bold stroke; much easier to see than a glyph arrow. It takes its colour from the
 * text around it. Size it with a `.chev` rule on the parent, and give the parent a hover or focus
 * rule that plays `chev-spin` (see styles.css) to make it turn a full circle.
 */
export function Chevron({ dir = 'right' }: { dir?: 'left' | 'right' }) {
  return (
    <svg className="chev" viewBox="0 0 12 20" aria-hidden="true" focusable="false">
      <path
        d={dir === 'left' ? 'M10 2l-8 8 8 8' : 'M2 2l8 8-8 8'}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
