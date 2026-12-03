import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type Props = { index: string; label: string; title: ReactNode };

export function SectionTitle({ index, label, title }: Props) {
  return (
    <div className="section-title">
      <Reveal variant="fade">
        <p className="eyebrow">
          <span>{index}</span>
          <span>{label}</span>
        </p>
      </Reveal>
      <Reveal variant="mask" delay={120}>
        <h2>{title}</h2>
      </Reveal>
    </div>
  );
}
