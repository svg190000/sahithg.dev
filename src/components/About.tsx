import type { ReactNode } from 'react';
import portrait from '../assets/profile.webp';
import { Card } from './Card';
import { Note } from './Note';
import { CountUp } from './CountUp';
import { Reveal } from './Reveal';
import { SectionTitle } from './SectionTitle';
import { Sky } from './Sky';
import { Tree } from './Tree';

const stats: { value: ReactNode; label: string }[] = [
  { value: <CountUp to={4} digits={2} />, label: 'Projects so far' },
  { value: <CountUp to={2027} from={2000} />, label: 'M.S. CS, UT Dallas' },
  { value: <CountUp to={200} suffix="+" />, label: 'Event attendees coordinated' },
  { value: '∞', label: 'Oat milk lattes' },
];

const icon = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
  'aria-hidden': true,
} as const;

const chapters: { id: string; label: string; glyph: ReactNode; text: ReactNode }[] = [
  {
    id: 'building',
    label: 'Building',
    glyph: (
      <svg {...icon}>
        <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" />
      </svg>
    ),
    text: (
      <>
        Most recently, I designed and shipped Sahasra, a production multi-tenant SaaS platform, end to end: React and
        TypeScript on the front, Node and Express in the middle, PostgreSQL underneath, and Stripe moving real money
        through it all. Getting Sahasra into production meant thinking through things I hadn’t encountered in smaller
        projects: <span className="mark mark--hl">tenant isolation, payment failures, data consistency</span>, and what
        happens when something inevitably goes wrong.
      </>
    ),
  },
  {
    id: 'foundation',
    label: 'Foundation',
    glyph: (
      <svg {...icon}>
        <path d="M12 3l9 5-9 5-9-5 9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5" />
      </svg>
    ),
    text: (
      <>
        I spend a lot of time thinking about what happens underneath the interface: how services communicate, where
        things can fail, and how to keep systems predictable under load. I’m particularly interested in{' '}
        <span className="mark mark--under">distributed systems, concurrency, and application security</span>.
      </>
    ),
  },
  {
    id: 'off',
    label: 'Off the clock',
    glyph: (
      <svg {...icon}>
        <path d="M2 19l6.5-11 4 6.5 3-4.5L22 19zM8.5 8l2 3" />
      </svg>
    ),
    text: (
      <>
        When I’m not writing code, you’ll find me volunteering at my local temple, out on a <span className="mark mark--circle">trail</span>{' '}
        somewhere, or tinkering with my home security lab.
      </>
    ),
  },
];

export function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <SectionTitle index="01" label="About" title="Hello, I’m Sahith." />

        {/* A bento: every piece is a card, laid out on one twelve-column grid (see styles.css). */}
        <div className="bento">
          <Reveal className="bento__quote" delay={100}>
            <Card className="quote-card">
              <blockquote className="quote-card__quote">
                {/* where the hero portrait lands (see PortraitFlight): inset beside the quote */}
                <span className="about__portrait" aria-hidden="true">
                  <img src={portrait} alt="" />
                </span>
                <span className="quote-card__text">
                  “I like the parts of software no one sees: the isolation boundaries, the retry logic, the auth
                  flow that <em className="mark mark--under">just works.</em>”
                </span>
              </blockquote>
              <div className="quote-card__scene" aria-hidden="true">
                <Sky />
                <div className="quote-card__grove">
                  <Tree variant="birch" className="about__tree about__tree--sm" color="#8ca08b" />
                  <Tree variant="spruce" className="about__tree about__tree--lg" sway />
                  <Tree variant="cypress" className="about__tree about__tree--md" color="#5d7865" />
                  <Tree variant="fir" className="about__tree about__tree--xs" color="var(--tomato)" />
                </div>
              </div>
            </Card>
            <Note side="left" top="4%" tilt={-4} arrow="swoosh">
              This is me!
            </Note>
            <Note side="left" top="63%" tilt={3} arrow="loop">
              my happy place
            </Note>
          </Reveal>

          <Reveal className="bento__lede" delay={160}>
            <Card className="lede-card">
              <p className="lede">
                I’m a software engineer and graduate student in Computer Science at The University of Texas at
                Dallas, on the Cybersecurity track.
              </p>
            </Card>
          </Reveal>

          {chapters.map((c, i) => (
            <Reveal key={c.label} className={`bento__chapter bento__chapter--${c.id}`} delay={220 + i * 80}>
              <Card as="article" className="chapter">
                <header className="chapter__head">
                  <span className="chapter__glyph">{c.glyph}</span>
                  <h3 className="chapter__label">{c.label}</h3>
                </header>
                <p>{c.text}</p>
              </Card>
              {c.id === 'building' && (
                <Note side="right" top="8%" tilt={3} arrow="curl">
                  real money. real users.
                </Note>
              )}
              {c.id === 'off' && (
                <Note side="right" top="22%" tilt={-3} arrow="squiggle">
                  touch grass. regularly.
                </Note>
              )}
            </Reveal>
          ))}
          {stats.map((s, i) => (
            <Reveal key={s.label} className="bento__stat" delay={i * 80}>
              <Card className="stat">
                <span className="stat__value">{s.value}</span>
                <span className="stat__label">{s.label}</span>
              </Card>
              {i === stats.length - 1 && (
                <Note side="right" top="2%" tilt={3} arrow="dash">
                  non-negotiable
                </Note>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
