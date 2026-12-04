import { useState, type ReactNode } from 'react';
import { profile, skills } from '../data/profile';
import { projects } from '../data/projects';

const S = ({ children }: { children: ReactNode }) => <span className="tok-str">"{children}"</span>;
const K = ({ children }: { children: ReactNode }) => <span className="tok-key">{children}</span>;

/** The whole site as the object literal it could have been. A wink for anyone reading closely. */
export function AsCode() {
  const [open, setOpen] = useState(false);

  return (
    <div className={`as-code ${open ? 'is-open' : ''}`}>
      <button className="as-code__toggle" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        {open ? 'hide source' : 'view as code'}
      </button>

      {/* Always mounted, so the card can open and close smoothly; hidden from assistive tech while shut. */}
      <div className="as-code__reveal" aria-hidden={!open}>
        <pre className="as-code__panel" aria-label="This site as a JavaScript object">
          <code>
            <span className="tok-kw">const</span> sahith = {'{'}
            {'\n  '}
            <K>name</K>: <S>{`${profile.firstName} ${profile.lastName}`}</S>,{'\n  '}
            <K>role</K>: <S>{profile.role}</S>,{'\n  '}
            <K>school</K>: <S>{profile.school}</S>,{'\n  '}
            <K>building</K>: <S>{profile.nowBuilding}</S>,{'\n  '}
            <K>focus</K>: [
            {skills.map((s, i) => (
              <span key={s.group}>
                <S>{s.group.toLowerCase()}</S>
                {i < skills.length - 1 ? ', ' : ''}
              </span>
            ))}
            ],{'\n  '}
            <K>projects</K>: {'{'}
            {projects.map((p) => (
              <span key={p.slug}>
                {'\n    '}
                <K>{p.slug.replace(/-(\w)/g, (_, c: string) => c.toUpperCase())}</K>: <S>{p.subtitle}</S>,
              </span>
            ))}
            {'\n  '}
            {'}'},{'\n  '}
            <K>email</K>: <S>{profile.email}</S>,{'\n  '}
            <K>openTo</K>: <S>software engineering roles</S>,{'\n'}
            {'}'};{'\n\n'}
            <span className="tok-kw">export default</span> sahith;
          </code>
        </pre>
      </div>
    </div>
  );
}
