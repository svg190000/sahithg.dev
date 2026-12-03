import { memo, type ReactElement } from 'react';
import type { DiagramKind } from '../data/projects';

type BoxProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  accent?: boolean;
  muted?: boolean;
};

function Box({ x, y, w, h, label, sub, accent, muted }: BoxProps) {
  const cls = accent ? 'dg__box dg__box--accent' : muted ? 'dg__box dg__box--muted' : 'dg__box';
  return (
    <g className={cls}>
      <rect x={x} y={y} width={w} height={h} rx="4" />
      <text x={x + w / 2} y={sub ? y + h / 2 - 5 : y + h / 2 + 4} className="dg__label">
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 12} className="dg__sub">
          {sub}
        </text>
      )}
    </g>
  );
}

/** Horizontal arrow with a solid head at the right end. */
function Arrow({ x, y, len, label }: { x: number; y: number; len: number; label?: string }) {
  return (
    <g className="dg__arrow">
      <line x1={x} y1={y} x2={x + len - 7} y2={y} />
      <path d={`M${x + len},${y}L${x + len - 8},${y - 4.5}L${x + len - 8},${y + 4.5}Z`} />
      {label && (
        <text x={x + len / 2} y={y - 9} className="dg__note">
          {label}
        </text>
      )}
    </g>
  );
}

/** A request passes two independent checks before it can reach one tenant's rows. */
function Tenancy() {
  const tenants = ['Temple A', 'Temple B', 'Temple C'];
  return (
    <svg
      viewBox="0 0 620 240"
      className="dg"
      role="img"
      aria-label="A request passes application authorization and row-level security before reaching a single tenant's data."
    >
      <Box x={4} y={89} w={84} h={40} label="Request" />
      <Arrow x={92} y={109} len={30} />
      <Box x={126} y={89} w={118} h={40} label="App authz" sub="Layer 1" accent />
      <Arrow x={248} y={109} len={30} />
      <Box x={282} y={89} w={138} h={40} label="Row-level security" sub="Layer 2" accent />
      {tenants.map((name, i) => (
        <g key={name}>
          <line className="dg__fan" x1={424} y1={109} x2={466} y2={20 + i * 76 + 24} />
          <Box
            x={470}
            y={20 + i * 76}
            w={142}
            h={48}
            label={name}
            sub={i === 1 ? 'scoped' : undefined}
            muted={i !== 1}
          />
        </g>
      ))}
    </svg>
  );
}

/** Seven nodes passing messages one way around a ring, with one node down. */
function Ring() {
  const n = 7;
  const cx = 160;
  const cy = 148;
  const r = 104;
  const down = 4;
  const at = (i: number) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
  };

  return (
    <svg
      viewBox="0 0 320 300"
      className="dg dg--ring"
      role="img"
      aria-label="Seven nodes in a ring passing messages one direction, with one node failed and traffic routed past it."
    >
      {Array.from({ length: n }, (_, i) => {
        const from = at(i);
        const to = at((i + 1) % n);
        const len = Math.hypot(to.x - from.x, to.y - from.y);
        const ux = (to.x - from.x) / len;
        const uy = (to.y - from.y) / len;
        const sx = from.x + ux * 24;
        const sy = from.y + uy * 24;
        const ex = to.x - ux * 26;
        const ey = to.y - uy * 26;
        const skip = i === down || (i + 1) % n === down;
        return (
          <g key={i} className={`dg__arrow ${skip ? 'dg__arrow--skip' : ''}`}>
            <line x1={sx} y1={sy} x2={ex} y2={ey} />
            <path
              d={`M${ex},${ey}L${ex - ux * 9 - uy * 4.5},${ey - uy * 9 + ux * 4.5}L${ex - ux * 9 + uy * 4.5},${ey - uy * 9 - ux * 4.5}Z`}
            />
          </g>
        );
      })}
      {Array.from({ length: n }, (_, i) => {
        const p = at(i);
        return (
          <g key={i} className={`dg__node ${i === down ? 'dg__node--down' : ''}`}>
            <circle cx={p.x} cy={p.y} r="20" />
            <text x={p.x} y={p.y + 4} className="dg__label">
              {i === down ? '×' : i + 1}
            </text>
          </g>
        );
      })}
      <text x={cx} y={cy - 4} className="dg__label">
        one order
      </text>
      <text x={cx} y={cy + 14} className="dg__sub">
        causal + total
      </text>
      <text x={cx} y={292} className="dg__note">
        the ring reforms around a failed node
      </text>
    </svg>
  );
}

/** The relay carries ciphertext and holds nothing that could decrypt it. */
function Relay() {
  return (
    <svg
      viewBox="0 0 620 170"
      className="dg"
      role="img"
      aria-label="Two clients hold the keys while the relay between them forwards ciphertext only."
    >
      <Box x={4} y={62} w={150} h={48} label="Client A" sub="holds keys" accent />
      <Arrow x={158} y={86} len={76} label="ciphertext" />
      <Box x={238} y={62} w={146} h={48} label="Relay" sub="no key material" />
      <Arrow x={388} y={86} len={76} label="ciphertext" />
      <Box x={468} y={62} w={148} h={48} label="Client B" sub="holds keys" accent />
      <g className="dg__brace">
        <path d="M238,120 L238,132 L384,132 L384,120" />
      </g>
      <text x={311} y={150} className="dg__note">
        compromise this and you get nothing
      </text>
    </svg>
  );
}

/** Endpoint telemetry becomes tuned detections mapped to ATT&CK. */
function Pipeline() {
  const techniques = ['T1059.001', 'T1136', 'T1547.001'];
  return (
    <svg
      viewBox="0 0 620 200"
      className="dg"
      role="img"
      aria-label="Windows telemetry flows into Splunk, becomes SPL detections, and maps to three ATT&CK techniques, with tuning feeding back."
    >
      <Box x={4} y={30} w={150} h={50} label="Windows VM" sub="Sysmon + Security" />
      <Arrow x={158} y={55} len={40} />
      <Box x={202} y={30} w={116} h={50} label="Splunk" sub="centralized" />
      <Arrow x={322} y={55} len={40} />
      <Box x={366} y={30} w={128} h={50} label="SPL searches" sub="detections" accent />
      <Arrow x={498} y={55} len={36} />
      <g className="dg__chips">
        {techniques.map((t, i) => (
          <g key={t}>
            <rect x={538} y={10 + i * 31} width={78} height={24} rx="2" />
            <text x={577} y={26 + i * 31} className="dg__sub">
              {t}
            </text>
          </g>
        ))}
      </g>
      <g className="dg__arrow dg__arrow--loop">
        <path className="dg__loop-line" d="M430,84 L430,140 L79,140 L79,86" />
        <path d="M79,78 L74.5,88 L83.5,88 Z" />
      </g>
      <text x={255} y={158} className="dg__note">
        tune against benign baseline
      </text>
      <text x={310} y={182} className="dg__note dg__note--quiet">
        a rule only ships once it fires on the attack and stays quiet on the noise
      </text>
    </svg>
  );
}

const DIAGRAMS: Record<DiagramKind, () => ReactElement> = {
  tenancy: Tenancy,
  ring: Ring,
  relay: Relay,
  pipeline: Pipeline,
};

const CAPTIONS: Record<DiagramKind, string> = {
  tenancy: 'Every request clears both layers before it can touch a single temple’s rows.',
  ring: 'Seven nodes, one agreed order, and a topology that heals when a node drops.',
  relay: 'The server in the middle is structurally unable to read what it forwards.',
  pipeline: 'From raw endpoint logs to detections that survive contact with normal activity.',
};

/** A small schematic of how a project actually works. */
export const Diagram = memo(function Diagram({ kind }: { kind: DiagramKind }) {
  const Shape = DIAGRAMS[kind];
  return (
    <figure className="diagram">
      <Shape />
      <figcaption>{CAPTIONS[kind]}</figcaption>
    </figure>
  );
});
