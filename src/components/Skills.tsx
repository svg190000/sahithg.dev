import { alsoSkills, skills } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionTitle } from './SectionTitle';

export function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <SectionTitle index="03" label="Skills" title="The tools I reach for." />
        <Reveal delay={100}>
          <p className="skills__intro">
            The languages, frameworks, and platforms I work with day to day, and the ideas that hold them together.
          </p>
        </Reveal>

        <dl className="skill-list">
          {skills.map((s, i) => (
            <Reveal key={s.group} className="skill-row" delay={i * 60}>
              <dt>
                {s.group}
                <span className="skill-row__purpose">{s.purpose}</span>
              </dt>
              <dd>
                {s.items.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </dd>
            </Reveal>
          ))}
        </dl>

        <Reveal delay={220}>
          <p className="skills__also">
            <span>Also comfortable with</span> {alsoSkills.join(' · ')}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
