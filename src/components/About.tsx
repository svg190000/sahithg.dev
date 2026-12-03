import { Reveal } from './Reveal';
import { SectionTitle } from './SectionTitle';
import { Tree } from './Tree';

const stats = [
  { value: '04', label: 'Projects so far' },
  { value: '2027', label: 'M.S. CS, UT Dallas' },
  { value: '200+', label: 'Event attendees coordinated' },
  { value: '∞', label: 'Oat milk lattes' },
];

export function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <SectionTitle index="01" label="About" title="Hello, I’m Sahith." />

        <div className="about__grid">
          <div className="about__aside">
            <Reveal delay={100}>
              <blockquote className="about__quote">
                “I like the parts of software no one sees: the isolation boundaries, the retry logic, the auth flow
                that <em>just works.</em>”
              </blockquote>
            </Reveal>
            <Reveal className="about__grove" delay={200} variant="fade">
              <Tree variant="birch" className="about__tree about__tree--sm" color="#8ca08b" />
              <Tree variant="spruce" className="about__tree about__tree--lg" sway />
              <Tree variant="cypress" className="about__tree about__tree--md" color="#5d7865" />
              <Tree variant="fir" className="about__tree about__tree--xs" color="var(--tomato)" />
            </Reveal>
          </div>

          <div className="about__body">
            <Reveal delay={150}>
              <p className="lede">
                I’m a software engineer and graduate student in Computer Science at The University of Texas at
                Dallas, on the Cybersecurity track.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <p>
                Most recently, I designed and shipped Sahasra, a production multi-tenant SaaS platform, end to end:
                React and TypeScript on the front, Node and Express in the middle, PostgreSQL underneath, and Stripe
                moving real money through it all. Building it taught me that good software is mostly about the
                decisions you make before anyone is watching.
              </p>
            </Reveal>
            <Reveal delay={290}>
              <p>
                My foundation is in full-stack development, distributed systems, and concurrency, with a security
                mindset baked in from the first commit. I enjoy taking messy, real-world problems and turning them
                into systems that are simple to use and hard to break.
              </p>
            </Reveal>
            <Reveal delay={360}>
              <p>
                When I’m not writing code, you’ll find me volunteering at my local temple, out on a trail somewhere,
                or tinkering with my home security lab.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="stats">
          {stats.map((s, i) => (
            <Reveal key={s.label} className="stat" delay={i * 90}>
              <span className="stat__value">{s.value}</span>
              <span className="stat__label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
