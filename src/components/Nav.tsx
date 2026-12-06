import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { scrollToSection, useScrollFrame } from "../lib/motion";
import { Chevron } from "./Chevron";
import { ProjectArt } from "./ProjectArt";

const links = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  /** The panel is costly to build, so it is kept mounted once it has been opened. */
  const [megaMounted, setMegaMounted] = useState(false);
  const closeTimer = useRef(0);

  useScrollFrame(() => {
    setScrolled(window.scrollY > 40);
    if (pathname !== "/") return setActive("");
    const line = window.innerHeight * 0.4;
    let current = "";
    for (const l of links) {
      const el = document.getElementById(l.id);
      if (el && el.getBoundingClientRect().top <= line) current = l.id;
    }
    setActive(current);
  });

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  /* The phone menu opens inside the bar: the page behind can still scroll, Escape
     closes it, and widening the window past the phone layout shuts it. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 980 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  /** Closing is delayed so the pointer can cross the gap between trigger and panel. */
  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMegaMounted(true);
    setMega(true);
  };
  const closeMega = (delay = 160) => {
    clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(false), delay);
  };

  const go = (id: string) => {
    setOpen(false);
    closeMega(0);
    if (pathname === "/") scrollToSection(id);
    else navigate("/", { state: { scrollTo: id } });
  };

  return (
    <header
      className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}
      onKeyDown={(e) => e.key === "Escape" && closeMega(0)}
    >
      <button
        className="nav__scrim"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />
      <div className="nav__bar">
        <Link
          to="/"
          className="wordmark"
          aria-label={`${profile.firstName} ${profile.lastName}, home`}
          onClick={() => setOpen(false)}
        >
          <strong>{profile.firstName}</strong>
        </Link>

        <span className="nav__rule" aria-hidden="true" />

        <nav className="nav__links" id="site-menu" aria-label="Sections">
          <div className="nav__list">
            <button
              className="nav__badge"
              style={{ "--i": -1 } as CSSProperties}
              onClick={() => go("contact")}
            >
              <span className="avail__dot" aria-hidden="true" />
              Open to work
            </button>
            {links.map((l, i) =>
              l.id === "projects" ? (
                <button
                  key={l.id}
                  style={{ "--i": i } as CSSProperties}
                  className={`nav__trigger ${active === l.id ? "is-active" : ""} ${mega ? "is-expanded" : ""}`}
                  aria-current={active === l.id ? "true" : undefined}
                  aria-expanded={mega}
                  onPointerEnter={openMega}
                  onPointerLeave={() => closeMega()}
                  onFocus={openMega}
                  onClick={() => go(l.id)}
                >
                  {l.label}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
              ) : (
                <button
                  key={l.id}
                  style={{ "--i": i } as CSSProperties}
                  className={active === l.id ? "is-active" : ""}
                  aria-current={active === l.id ? "true" : undefined}
                  onPointerEnter={() => closeMega(0)}
                  onClick={() => go(l.id)}
                >
                  {l.label}
                </button>
              ),
            )}
            <a
              className="nav__resume"
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
            >
              Résumé
            </a>
          </div>
        </nav>

        <button
          className="nav__status"
          onClick={() => go("contact")}
          aria-label="Open to opportunities. Get in touch."
        >
          <span className="avail__dot" aria-hidden="true" />
          <span className="nav__status-text">Open to work</span>
        </button>

        <button
          className="nav__toggle"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label="Menu"
        >
          <span />
          <span />
        </button>
      </div>

      {megaMounted && (
        <div
          className={`mega ${mega ? "is-open" : ""}`}
          onPointerEnter={openMega}
          onPointerLeave={() => closeMega()}
        >
          <div className="mega__intro">
            <h2>Things I’ve built</h2>
            <p>
              Production systems that are multi-tenant, secure, and hard to
              break.
            </p>
            <button className="mega__all" onClick={() => go("projects")}>
              All projects <Chevron />
            </button>
          </div>

          <div className="mega__cards">
            {projects.map((p, i) => (
              <Link
                key={p.slug}
                to={`/work/${p.slug}`}
                className="mega__card"
                onClick={() => closeMega(0)}
              >
                <ProjectArt project={p} seed={i + 1} poster="portrait" />
                <span className="mega__label">{p.title}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
