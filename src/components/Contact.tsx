import { useState, type FormEvent } from 'react';
import { profile } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionTitle } from './SectionTitle';

export function Contact() {
  const [name, setName] = useState('');
  const [from, setFrom] = useState('');
  const [note, setNote] = useState('');

  const compose = (e: FormEvent) => {
    e.preventDefault();
    const subject = name ? `Hello from ${name}` : 'Hello from your site';
    const body = [note, '', name && `— ${name}`, from].filter(Boolean).join('\n');
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <SectionTitle
          index="05"
          label="Contact"
          title={
            <>
              Let’s build something <em>together.</em>
            </>
          }
        />
        <Reveal delay={200}>
          <p className="contact__text">
            I’m looking for software engineering roles where I can build and scale production systems. If you’re
            hiring, collaborating, or just want to talk shop about distributed systems or security, my inbox is open.
          </p>
        </Reveal>

        <div className="contact__grid">
          <Reveal delay={280}>
            <form className="composer" onSubmit={compose}>
              <label className="field">
                <span>Your name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              </label>
              <label className="field">
                <span>Email address</span>
                <input type="email" value={from} onChange={(e) => setFrom(e.target.value)} autoComplete="email" />
              </label>
              <label className="field">
                <span>What do you have in mind?</span>
                <textarea rows={4} value={note} onChange={(e) => setNote(e.target.value)} />
              </label>
              <button className="btn btn--solid" type="submit">
                Create email draft
              </button>
              <p className="composer__note">Opens your own mail app with everything filled in. Nothing is sent here.</p>
            </form>
          </Reveal>

          <Reveal delay={340} className="contact__direct">
            {/* Asleep on the gap the form leaves beside it. */}
            <img
              className="contact__fox"
              src={`${import.meta.env.BASE_URL}props/scene/fox-sleeping.png`}
              alt=""
              aria-hidden="true"
              draggable={false}
            />
            <p className="contact__or">Or reach me directly</p>
            <a className="contact__email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="contact__links">
              <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
                Download résumé
              </a>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              {profile.github && (
                <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
