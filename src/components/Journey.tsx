import type { CSSProperties } from 'react';
import { timeline } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionTitle } from './SectionTitle';
import { Tree } from './Tree';

/** Timeline where each milestone's tree is a little taller than the last. */
export function Journey() {
  return (
    <section className="journey" id="journey">
      <div className="container">
        <SectionTitle index="04" label="Journey" title="How I got here." />

        <ol className="milestones">
          {timeline.map((t, i) => {
            const latest = i === timeline.length - 1;
            return (
              <Reveal key={t.title} className="milestone" delay={i * 80}>
                <div className="milestone__tree" style={{ '--grow': i } as CSSProperties}>
                  <Tree variant="spruce" color={latest ? 'var(--tomato)' : 'var(--forest)'} sway={latest} />
                </div>
                <span className="milestone__when">{t.when}</span>
                <div className="milestone__body">
                  <h3>{t.title}</h3>
                  <p className="milestone__place">{t.place}</p>
                  <p>{t.note}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
