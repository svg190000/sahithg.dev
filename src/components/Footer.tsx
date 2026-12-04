import { profile } from '../data/profile';
import { AsCode } from './AsCode';
import { Treeline } from './Forest';
import { Fox } from './Fox';

export function Footer({ treeline = true }: { treeline?: boolean }) {
  return (
    <footer className="footer" data-surface="forest">
      {treeline && <Treeline seed={23} />}

      {/* The strip the fox crosses, right under the forest, with room for a big fox. */}
      <div className="footer__trail" aria-hidden="true">
        <Fox className="footer__fox" />
      </div>

      <div className="container footer__inner">
        <div className="footer__top">
          <p className="footer__sign">You’ve wandered far. The fox approves.</p>

          <div className="footer__brand">
            <p className="wordmark">
              <strong>{profile.firstName}</strong> {profile.lastName}
            </p>
            <p className="footer__role">
              {profile.role} · {profile.school}
            </p>
          </div>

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
        </div>

        <div className="footer__bottom">
          <p className="footer__fine">
            © {new Date().getFullYear()} {profile.firstName} {profile.lastName} · Built with React &amp; TypeScript
          </p>
          <AsCode />
        </div>
      </div>
    </footer>
  );
}
