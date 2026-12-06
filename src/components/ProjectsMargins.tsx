import type { ReactNode } from 'react';
import { Note } from './Note';

/**
 * The margins beside the featured project, on screens wide enough to have them. One page of a
 * project journal, split across the card: on the left where it started and the problem, on the right
 * the challenge (with a sketch of many temples on one platform) and the bigger idea. Both margins are built the same way
 * (a small-caps heading, a few lines, one handwritten remark in coral) and both start level with
 * the card's own header row.
 *
 * Only things already said about Sahasra on this site are said here. They sit inside the featured
 * card's reveal wrapper and fade in with it.
 */

/** The y of each temple in the sketch; they stand one under another, on one line. */
const TENANTS = [6, 82, 158] as const;

/** One temple: a boundary of its own, and inside it, its own public website. */
function Temple({ y, hot }: { y: number; hot?: boolean }) {
  return (
    <g className={hot ? 'pg__hot' : undefined} transform={`translate(6 ${y})`}>
      <rect className="pg__bound" x="0" y="0" width="64" height="62" rx="4" />
      <rect x="8" y="9" width="48" height="44" rx="2" />
      <path d="M8 16H56" />
      <circle className="pg__dot" cx="12.5" cy="12.5" r="1" />
      <circle className="pg__dot" cx="16.5" cy="12.5" r="1" />
      {/* a temple tower on the page */}
      <path d="M26 46H38M28 46V41H36V46M30.5 41V37H33.5V41M31.5 37V33H32.5V37M32 33V29.5" />
    </g>
  );
}

/**
 * Many temples, one platform: each temple is its own space, and one platform serves them all. It
 * stands in the right margin, so the platform is the bar against the card and the temples lead
 * away from it, outward.
 */
function Tenancy() {
  return (
    <svg className="pg__svg" viewBox="0 0 120 226" fill="none" aria-hidden="true">
      {/* drawn facing left, then turned round so the platform meets the card */}
      <g transform="translate(120 0) scale(-1 1)">
        <rect className="pg__spine" x="98" y="4" width="16" height="214" rx="3" />
        {/* each temple reaches the platform; the lines draw themselves in */}
        <g className="pg__lines">
          {TENANTS.map((y, i) => (
            <path key={y} className={i === 1 ? 'pg__hot' : undefined} pathLength={1} d={`M70 ${y + 31}H98`} />
          ))}
        </g>
        {TENANTS.map((y, i) => (
          <Temple key={y} y={y} hot={i === 1} />
        ))}
      </g>
      {/* the label is set after the turn, so that it still reads from the bottom up */}
      <text className="pg__spinetext" transform="translate(18.5 111) rotate(-90)" textAnchor="middle">
        ONE PLATFORM
      </text>
    </svg>
  );
}

/** A heading with its lines under it. */
function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <span className="pg__block">
      <span className="pg__eyebrow">{title}</span>
      {children}
    </span>
  );
}

export function ProjectsMargins() {
  return (
    <>
      <span className="pg pg--left" aria-hidden="true">
        <Block title="01 — Where it started">
          <span className="pg__story">
            I volunteer at my local temple. After seeing how much was handled manually, I started building the
            software I wished they had.
          </span>
        </Block>
        <Block title="02 — The problem">
          <span className="pg__story">
            The temple relied on spreadsheets, paper sign-ups, and several disconnected tools to keep things
            running.
          </span>
        </Block>
        <Note side="left" flow tilt={-2} arrow="swoosh">
          too many tools for everyday things
        </Note>
        <Note side="left" flow tilt={2} arrow="loop">
          why stop at one temple?
        </Note>
      </span>

      <span className="pg pg--right" aria-hidden="true">
        <Block title="03 — The challenge">
          <span className="pg__story">
            Building for one temple was straightforward. Building for many meant keeping every
            organization&rsquo;s data separate.
          </span>
          <Tenancy />
        </Block>
        <Note side="right" flow tilt={2} arrow="curl">
          one platform, separate data
        </Note>
        <Block title="04 — The bigger idea">
          <span className="pg__story">
            What started at one temple became something I wanted to make available to others.
          </span>
        </Block>
      </span>
    </>
  );
}
