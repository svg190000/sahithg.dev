import { Link, Navigate, useParams } from 'react-router-dom';
import { Diagram } from '../components/Diagram';
import { Footer } from '../components/Footer';
import { Treeline } from '../components/Forest';
import { Metric } from '../components/Metric';
import { ProjectArt } from '../components/ProjectArt';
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
                ← All projects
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
              <Reveal delay={260}>
                <Metric metric={project.metric} size="lg" />
              </Reveal>
            </div>
            <Reveal className="project__art" delay={150} variant="fade">
              <ProjectArt project={project} seed={index + 1} poster="portrait" />
            </Reveal>
          </div>
        </section>

        <section className="project__meta container">
          {[
            ['Year', project.year],
            ['Role', project.role],
            ['Category', project.category],
          ].map(([k, v], i) => (
            <Reveal key={k} delay={i * 70}>
              <span>{k}</span>
              <strong>{v}</strong>
            </Reveal>
          ))}
          <Reveal delay={210}>
            <span>Status</span>
            <strong>
              <span className={statusClass(project.status)}>{project.status}</span>
            </strong>
          </Reveal>
        </section>

        {project.diagram && (
          <section className="project__diagram container">
            <Reveal variant="fade">
              <Diagram kind={project.diagram} />
            </Reveal>
          </section>
        )}

        <section className="project__body container">
          <div className="project__story">
            <Reveal variant="fade">
              <h2 className="project__h">The challenge</h2>
              <p>{project.challenge}</p>
            </Reveal>

            <Reveal variant="fade" delay={60}>
              <h2 className="project__h">My approach</h2>
            </Reveal>
            <ol className="steps">
              {project.approach.map((step, i) => (
                <Reveal key={step.title} className="step" delay={i * 70}>
                  <span className="step__n">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </Reveal>
              ))}
            </ol>

            <Reveal variant="fade" delay={60}>
              <h2 className="project__h">The impact</h2>
              <p>{project.impact.summary}</p>
            </Reveal>
            {project.impact.shift && (
              <Reveal delay={120}>
                <div className="shift">
                  <p className="shift__label">{project.impact.shift.label}</p>
                  <div className="shift__pair">
                    <div className="shift__side">
                      <span>Before</span>
                      <strong>{project.impact.shift.before}</strong>
                    </div>
                    <span className="shift__arrow" aria-hidden="true">
                      →
                    </span>
                    <div className="shift__side shift__side--after">
                      <span>After</span>
                      <strong>{project.impact.shift.after}</strong>
                    </div>
                  </div>
                </div>
              </Reveal>
            )}
          </div>

          <aside className="project__aside">
            <Reveal>
              <h2 className="project__h">Highlights</h2>
              <ul className="project__highlights">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="project__h">Tech stack</h2>
              <div className="chips">
                {project.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
            {project.links && project.links.length > 0 && (
              <Reveal delay={160}>
                <div className="project__links">
                  {project.links.map((l) => (
                    <a key={l.href} className="btn btn--solid" href={l.href} target="_blank" rel="noreferrer">
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              </Reveal>
            )}
          </aside>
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
