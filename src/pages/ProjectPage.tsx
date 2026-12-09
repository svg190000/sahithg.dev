import { Link, Navigate, useParams } from 'react-router-dom';
import { Card } from '../components/Card';
import { Chevron } from '../components/Chevron';
import { Diagram } from '../components/Diagram';
import { Footer } from '../components/Footer';
import { Treeline } from '../components/Forest';
import { Metric } from '../components/Metric';
import { ProjectArt } from '../components/ProjectArt';
import { ProjectDemo } from '../components/ProjectDemo';
import { Reveal } from '../components/Reveal';
import { projects, statusClass } from '../data/projects';

export function ProjectPage() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return <Navigate to="/" replace />;

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <main className="project" key={project.slug}>
        <section className="project__hero">
          <div className="container project__hero-inner">
            <div>
              <Link to="/" state={{ scrollTo: 'projects' }} className="project__back">
                <Chevron dir="left" /> All projects
              </Link>
              <Reveal variant="fade">
                <p className="eyebrow">
                  <span>Project {String(index + 1).padStart(2, '0')}</span>
                  <span>{project.category}</span>
                </p>
              </Reveal>
              <Reveal variant="mask" delay={100}>
                <h1 className="project__title">{project.title}</h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="project__subtitle">{project.subtitle}</p>
                <p className="project__summary">{project.summary}</p>
              </Reveal>
              {project.live && (project.live.href || import.meta.env.DEV) && (
                <Reveal delay={230}>
                  <div className="project__actions">
                    {project.live.href ? (
                      <a className="btn btn--solid" href={project.live.href} target="_blank" rel="noreferrer">
                        {project.live.label} <Chevron />
                      </a>
                    ) : (
                      <span className="btn btn--slot" title="Set live.href in src/data/projects.ts">
                        {project.live.label} (add URL)
                      </span>
                    )}
                  </div>
                </Reveal>
              )}
              <Reveal delay={260}>
                <div className="project__metrics">
                  <Metric metric={project.metric} size="lg" />
                  {project.moreMetrics?.map((m) => (
                    <Metric key={m.label} metric={m} size="lg" />
                  ))}
                </div>
              </Reveal>
            </div>
            <Reveal className="project__art" delay={150} variant="fade">
              <ProjectArt project={project} seed={index + 1} poster="portrait" />
            </Reveal>
          </div>
        </section>

        <section className="project__board container">
          <div className="project__facts">
            {(
              [
                ['Year', project.year],
                ['Role', project.role],
                ['Category', project.category],
              ] as const
            ).map(([k, v], i) => (
              <Reveal key={k} delay={i * 70}>
                <Card className="project__fact">
                  <span>{k}</span>
                  <strong>{v}</strong>
                </Card>
              </Reveal>
            ))}
            <Reveal delay={210}>
              <Card className="project__fact">
                <span>Status</span>
                <strong>
                  <span className={statusClass(project.status)}>{project.status}</span>
                </strong>
              </Card>
            </Reveal>
          </div>

          <div className="project__grid">
            {project.demo && project.demo.length > 0 && (
              <Reveal className="project__demo" variant="fade">
                <Card className="project__panel">
                  <h2 className="project__h">See it running</h2>
                  <ProjectDemo items={project.demo} />
                </Card>
              </Reveal>
            )}

            <Reveal className="project__challenge-wrap" variant="fade">
              <Card className="project__challenge">
                <h2 className="project__h">The challenge</h2>
                <p>{project.challenge}</p>
              </Card>
            </Reveal>

            <Reveal className="project__highlights-wrap" delay={80}>
              <Card className="project__panel">
                <h2 className="project__h">Highlights</h2>
                <ul className="project__highlights">
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </Card>
            </Reveal>

            <Reveal className="project__approach" variant="fade" delay={40}>
              <Card className="project__panel">
                <h2 className="project__h">My approach</h2>
                <ol className="steps">
                  {project.approach.map((step, i) => (
                    <li key={step.title} className="step">
                      <span className="step__n">{String(i + 1).padStart(2, '0')}</span>
                      <h3>{step.title}</h3>
                      <p>{step.detail}</p>
                    </li>
                  ))}
                </ol>
              </Card>
            </Reveal>

            <div className="project__side">
              <Reveal delay={100}>
                <Card className="project__panel">
                  <h2 className="project__h">The impact</h2>
                  <p>{project.impact.summary}</p>
                  {project.impact.shift && (
                    <div className="shift">
                      <p className="shift__label">{project.impact.shift.label}</p>
                      <div className="shift__pair">
                        <div className="shift__side">
                          <span>Before</span>
                          <strong>{project.impact.shift.before}</strong>
                        </div>
                        <span className="shift__arrow">
                          <Chevron />
                        </span>
                        <div className="shift__side shift__side--after">
                          <span>After</span>
                          <strong>{project.impact.shift.after}</strong>
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
              </Reveal>
              <Reveal delay={140}>
                <Card className="project__panel">
                  <h2 className="project__h">Tech stack</h2>
                  <ul className="project__chips">
                    {project.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            </div>

            {project.diagram && (
              <Reveal className="project__span" variant="fade" delay={60}>
                <Card className="project__panel">
                  <h2 className="project__h">How it fits together</h2>
                  <Diagram kind={project.diagram} />
                </Card>
              </Reveal>
            )}
          </div>
        </section>

        <Link to={`/work/${next.slug}`} className="project__next" data-surface="forest">
          <Treeline seed={index + 31} />
          <span className="eyebrow">
            <span>Next project</span>
          </span>
          <strong>{next.title}</strong>
          <span className="project__next-sub">{next.subtitle}</span>
        </Link>
      </main>
      <Footer treeline={false} />
    </>
  );
}
