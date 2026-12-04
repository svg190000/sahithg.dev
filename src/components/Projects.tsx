import { Link } from 'react-router-dom';
import { projects, statusClass } from '../data/projects';
import { ProjectArt } from './ProjectArt';
import { Reveal } from './Reveal';
import { SectionTitle } from './SectionTitle';
import { Tree } from './Tree';

/** A plain > in a bold stroke; much easier to see than a glyph arrow. */
function Chevron() {
  return (
    <svg className="chev" viewBox="0 0 12 20" aria-hidden="true" focusable="false">
      <path d="M2 2l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

/**
 * One project gets the stage; the rest wait underneath. The first entry in `projects` is the
 * feature, so reordering that list is how you choose what the visitor sees first.
 */
export function Projects() {
  const [feature, ...rest] = projects;
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section className="projects" id="projects">
      <div className="container">
        <SectionTitle index="02" label="Projects" title="Things I’ve built." />

        <Reveal variant="fade">
          <article className="feat">
            <header className="feat__top">
              <span>01 — Featured project</span>
              <span>{feature.year}</span>
            </header>

            <Link to={`/work/${feature.slug}`} className="feat__art" draggable={false} aria-label={`Open ${feature.title}`}>
              <ProjectArt project={feature} seed={1} />
            </Link>

            <div className="feat__head">
              <h3 className="feat__title">
                <Link to={`/work/${feature.slug}`} draggable={false}>
                  {feature.title}
                </Link>
              </h3>
              <span className={statusClass(feature.status)}>{feature.status}</span>
            </div>
            <p className="feat__sub">{feature.subtitle}</p>
            <p className="feat__summary">{feature.summary}</p>

            <dl className="feat__facts">
              <div>
                <dt>Role</dt>
                <dd>{feature.role}</dd>
              </div>
              <div>
                <dt>Technology</dt>
                <dd>{feature.stack.slice(0, 5).join(' · ')}</dd>
              </div>
            </dl>

            <Link to={`/work/${feature.slug}`} className="feat__go" draggable={false} aria-label={`Open the ${feature.title} case study`}>
              <Chevron />
            </Link>
          </article>
        </Reveal>

        {rest.length > 0 && (
          <>
            <div className="archive__bar">
              <span>More from the archive</span>
              <span className="archive__count">{pad(projects.length)} projects</span>
            </div>

            <ul className="archive">
              {rest.map((p, i) => (
                <li key={p.slug}>
                  <Reveal delay={i * 90}>
                    <Link to={`/work/${p.slug}`} className="archive__card" draggable={false}>
                      <span className="archive__meta">
                        {pad(i + 2)} / {p.year}
                      </span>
                      <strong className="archive__title">{p.title}</strong>
                      <span className="archive__cat">{p.category}</span>
                      <span className="archive__go">
                        <Chevron />
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </>
        )}

        <p className="projects__soon">
          <Tree variant="fir" color="var(--sage)" />
          More projects are still growing
        </p>
      </div>
    </section>
  );
}
