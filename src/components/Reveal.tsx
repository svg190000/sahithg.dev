import type { CSSProperties, ReactNode } from 'react';
import { useInView } from '../lib/motion';

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: 'rise' | 'fade' | 'mask';
};

export function Reveal({ children, className = '', delay = 0, variant = 'rise' }: Props) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal reveal--${variant} ${inView ? 'is-visible' : ''} ${className}`}
      style={{ '--delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
