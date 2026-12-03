import type { Project } from '../data/projects';

type Props = { metric: Project['metric']; size?: 'sm' | 'lg' };

/** The one number that sums a project up. */
export function Metric({ metric, size = 'sm' }: Props) {
  return (
    <p className={`metric metric--${size}`}>
      <strong>{metric.value}</strong>
      <span>{metric.label}</span>
    </p>
  );
}
