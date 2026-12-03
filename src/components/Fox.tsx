/**
 * The fox, played the old way: every drawing laid out in one strip, with a window the
 * width of a single frame stepped along it. One image to fetch, and the whole run happens
 * in the compositor — nothing here re-renders while it crosses the page.
 */
export function Fox({ className = '' }: { className?: string }) {
  const strip = `url("${import.meta.env.BASE_URL}props/fox/fox-run.png")`;
  return <span className={`fox ${className}`} style={{ backgroundImage: strip }} aria-hidden="true" />;
}
