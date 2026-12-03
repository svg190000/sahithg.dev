import { profile } from '../data/profile';
import { AsCode } from './AsCode';
import { Treeline } from './Forest';
import { Fox } from './Fox';

export function Footer({ treeline = true }: { treeline?: boolean }) {
  return (
    <footer className="footer" data-surface="forest">
      {treeline && <Treeline seed={23} />}
      <div className="footer__trail" aria-hidden="true">
        <Fox className="footer__fox" />
      </div>
      <div className="container footer__inner">
        <p className="wordmark">
          <strong>{profile.firstName}</strong> {profile.lastName}
        </p>
        <nav className="footer__links" aria-label="Elsewhere">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}
          <a href={profile.resume} target="_blank" rel="noreferrer">
            Résumé
          </a>
        </nav>
        <AsCode />
        <p className="footer__fine">
          © {new Date().getFullYear()} {profile.firstName} {profile.lastName} · Built with React &amp; TypeScript
        </p>
        <p className="footer__sign">You scrolled all the way down here. So did the fox.</p>
      </div>
    </footer>
  );
}
