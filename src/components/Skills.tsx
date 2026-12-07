import { useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { alsoSkills, skills, type SkillChapter } from '../data/profile';
import { projects } from '../data/projects';
import { Note } from './Note';
import { Reveal } from './Reveal';
import { SectionTitle } from './SectionTitle';

/**
 * Small line drawings, one per chapter, in the same hand as the rest of the site: logs and a
 * flame for building, tree rings for what lies underneath, a fir in a shield for protecting.
 * Every stroke has pathLength 1, so the stylesheet can draw them in with one dash animation
 * when the card scrolls into view.
 */
const art: Record<SkillChapter['id'], ReactNode> = {
  build: (
    <>
      <path pathLength={1} d="M10 54 L54 42" />
      <path pathLength={1} d="M10 42 L54 54" />
      <path pathLength={1} className="ill__spark" d="M32 12 C41 23 43 31 32 41 C21 31 23 23 32 12 Z" />
      <path pathLength={1} className="ill__spark" d="M32 27 C36 32 36 35 32 38 C28 35 28 32 32 27 Z" />
    </>
  ),
  understand: (
    <>
      <circle pathLength={1} cx="32" cy="32" r="22" />
      <circle pathLength={1} cx="32" cy="32" r="14" />
      <circle pathLength={1} cx="32" cy="32" r="6" />
      <path pathLength={1} d="M32 32 L55 21" />
      <circle className="ill__spark ill__dot" cx="32" cy="32" r="1.8" />
    </>
  ),
  protect: (
    <>
      <path pathLength={1} d="M32 5 L55 13 V32 C55 46 45 56 32 61 C19 56 9 46 9 32 V13 Z" />
      <path pathLength={1} className="ill__spark" d="M32 18 L24 31 H28.5 L21 42 H43 L35.5 31 H40 Z" />
      <path pathLength={1} d="M32 42 V50" />
    </>
  ),
};

const romans = ['01', '02', '03'];

export function Skills() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  /** The tool under the pointer, and the chapter it belongs to. */
  const [hot, setHot] = useState<{ id: SkillChapter['id']; tool: string } | null>(null);

  const toggle = (id: string) =>
    setOpen((o) => {
      const next = !o[id];
      // the two lower cards share a row, so only one of them is open at a time
      if (id === 'understand' || id === 'protect') {
        return { ...o, understand: false, protect: false, [id]: next };
      }
      return { ...o, [id]: next };
    });
  const slugTitle = (slug: string) => projects.find((p) => p.slug === slug);

  return (
    <section className="skills" id="skills">
      <div className="container">
        <SectionTitle index="03" label="Skills" title="The tools I reach for." />

        <div className="field-grid">
          {skills.map((c, i) => {
            const own = hot?.id === c.id;
            const kin = !own && hot ? (skills.find((s) => s.id === hot.id)?.kin[hot.tool] ?? []).includes(c.id) : false;
            const isOpen = !!open[c.id];
            const panel = `field-notes-${c.id}`;
            return (
              <Reveal key={c.id} className={`guide guide--${c.id}`} delay={160 + i * 170}>
                <article
                  className={`card field__card${own ? ' is-lit' : ''}${kin ? ' is-kin' : ''}${isOpen ? ' is-open' : ''}`}
                  onClick={(e: MouseEvent) => {
                    if ((e.target as HTMLElement).closest('a')) return;
                    toggle(c.id);
                  }}
                >
                  <header className="field__head">
                    <p className="field__kicker">
                      <span>
                        {romans[i]} / {c.group}
                      </span>
                      <span className="field__echo" aria-hidden="true">
                        {kin && hot ? `also ${hot.tool}` : ''}
                      </span>
                    </p>
                    <svg className="ill" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
                      {art[c.id]}
                    </svg>
                  </header>

                  <h3 className="field__title">{c.headline}</h3>
                  <p className="field__line">{c.purpose}</p>

                  <ul className="field__chips">
                    {c.items.map((t) => (
                      <li
                        key={t}
                        onPointerEnter={(e) => e.pointerType === 'mouse' && setHot({ id: c.id, tool: t })}
                        onPointerLeave={() => setHot(null)}
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="field__notes" id={panel} role="region" aria-label={`${c.group}: how I use these`}>
                    <div>
                      <p className="field__text">{c.notes}</p>
                      <p className="field__used">
                        <span>Used in</span>
                        {c.projects.map((slug) => {
                          const p = slugTitle(slug);
                          return p ? (
                            <Link key={slug} to={`/work/${slug}`} draggable={false}>
                              {p.title}
                            </Link>
                          ) : null;
                        })}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="field__toggle"
                    aria-expanded={isOpen}
                    aria-controls={panel}
                    onClick={(e: MouseEvent) => {
                      e.stopPropagation();
                      toggle(c.id);
                    }}
                    onKeyDown={(e: KeyboardEvent) => e.stopPropagation()}
                  >
                    <span>{isOpen ? 'Close notes' : 'Field notes'}</span>
                    <i aria-hidden="true" />
                  </button>
                </article>
                {c.id === 'build' && (
                  <Note side="right" top="62%" tilt={3} arrow="curl" width={7}>
                    click for the field notes
                  </Note>
                )}
                {c.id === 'understand' && (
                  <Note side="left" top="20%" tilt={-3} arrow="swoosh" width={7}>
                    build the hard part by hand
                  </Note>
                )}
                {c.id === 'protect' && (
                  <Note side="right" top="18%" tilt={2} arrow="squiggle" width={7}>
                    the Cybersecurity track
                  </Note>
                )}
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={160 + skills.length * 170}>
          <div className="toolkit">
            <p className="toolkit__label">The rest of the toolkit</p>
            <p className="toolkit__list">{alsoSkills.join(' · ')}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
