import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type Props = { title: ReactNode };

export function SectionTitle({ title }: Props) {
  return (
    <div className="section-title">
      <Reveal variant="mask">
        <h2>{title}</h2>
      </Reveal>
    </div>
  );
}
