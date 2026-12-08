/**
 * Every project on the site lives here. To add a new one, copy an entry,
 * give it a unique `slug`, and it will appear in the Projects grid and get its
 * own page at #/work/<slug>. Without an `image`, the card gets a drawn forest
 * scene in the chosen `tone`; to use a screenshot instead, put it in /public
 * and set `image: 'my-shot.png'`.
 */
export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  status: 'Completed' | 'Active' | 'In Progress';
  category: string;
  summary: string;
  stack: string[];
  /** One hard number that sums the project up, shown large on the card and page. */
  metric: { value: string; label: string };
  /** Further figures shown beside the main one on the project page only. */
  moreMetrics?: { value: string; label: string }[];
  /** The problem, in plain terms, before any solution. */
  challenge: string;
  /** How it was solved, as ordered steps. */
  approach: { title: string; detail: string }[];
  impact: {
    summary: string;
    /** Optional side-by-side change the project caused. */
    shift?: { label: string; before: string; after: string };
  };
  highlights: string[];
  /** Which schematic to draw on the project page. */
  diagram?: DiagramKind;
  links?: { label: string; href: string }[];
  /** A running instance people can open. Leave `href` empty to hold the slot until it is ready. */
  live?: { label: string; href: string };
  /**
   * Screenshots and recordings, shown in order; the first is the large one. Paths are relative
   * to /public. A file that is missing shows as a labelled slot in dev and is hidden in builds.
   */
  demo?: DemoItem[];
  image?: string;
  /** Oat milk daylight or green night. Either way the sun is tomato. */
  tone?: 'day' | 'night';
};

export type DemoItem = {
  kind: 'image' | 'video';
  src: string;
  /** Still frame shown before a video plays. */
  poster?: string;
  alt: string;
  caption?: string;
};

export type DiagramKind = 'tenancy' | 'ring' | 'relay' | 'pipeline';

export const statusClass = (status: Project['status']) =>
  `badge badge--${status.replace(/\s/g, '-').toLowerCase()}`;

export const projects: Project[] = [
  {
    slug: 'sahasra',
    title: 'Sahasra',
    subtitle: 'Multi-Tenant SaaS Platform for Temples',
    year: '2026',
    role: 'Founder & Developer',
    status: 'Active',
    category: 'Full-Stack · SaaS',
    summary:
      'One platform for temple operations — bringing websites, kiosk sales, payments, communications, scheduling, memberships, and reporting together.',
    stack: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Stripe', 'Docker', 'Cloud Run'],
    metric: {
      value: '2',
      label: 'independent isolation layers guarding every tenant’s data',
    },
    moreMetrics: [{ value: '1', label: 'live organization on the platform' }],
    challenge:
      'The temple I have volunteered at for over a decade ran every large event on spreadsheets, paper sign-ups, and goodwill. I wanted to build the software I wished they had — and then make it work for every temple, not just one. That turns a website into a multi-tenant platform, where the hard part is not the features but the boundaries between customers.',
    approach: [
      {
        title: 'One codebase, many temples',
        detail:
          'A React and TypeScript single-page app backed by a Node and Express REST API over Supabase Postgres. Each temple is a tenant with its own public website, kiosk point-of-sale, scheduling, memberships, and reporting — all served from shared code.',
      },
      {
        title: 'Isolation enforced twice',
        detail:
          'Tenant boundaries are checked in application authorization, then again by PostgreSQL row-level security scoped per transaction. A bug in one layer can never leak another temple’s data on its own.',
      },
      {
        title: 'Real money, hardened paths',
        detail:
          'Stripe Connect pays out per tenant alongside subscriptions and in-person terminal flows. Sessions use httpOnly cookies with bcrypt, rate limiting, and CSRF protection.',
      },
      {
        title: 'Proof it stays correct',
        detail:
          'Vitest suites and a CI audit gate block cross-tenant regressions before they ship, so isolation is something I can demonstrate rather than assert.',
      },
    ],
    impact: {
      summary:
        'A structured security review of every auth surface closed broken access control, host-header injection, and user enumeration before launch. The platform now runs containerized on Google Cloud Run.',
      shift: {
        label: 'How a temple runs a 200-person event',
        before: 'Spreadsheets, paper sign-ups, and goodwill',
        after: 'One platform, from kiosk to reporting',
      },
    },
    highlights: [
      'Stripe Connect payouts per tenant, subscriptions, and in-person payments at kiosks and terminals',
      'Row-level security as defense-in-depth behind application-level authorization checks',
      'Hardened auth: httpOnly-cookie sessions, bcrypt, rate limiting, and CSRF protection',
      'Structured security review of every auth surface — fixed broken access control, host-header injection, and user enumeration',
      'Vitest suites and a CI audit gate that blocks cross-tenant regressions before they ship',
      'Containerized and deployed on Google Cloud Run',
    ],
    diagram: 'tenancy',
    live: { label: 'Visit a live temple', href: '' },
    demo: [
      {
        kind: 'video',
        src: 'projects/sahasra/walkthrough.mp4',
        poster: 'projects/sahasra/walkthrough.webp',
        alt: 'A walkthrough of a temple running an event on Sahasra',
        caption: 'Walkthrough',
      },
      {
        kind: 'image',
        src: 'projects/sahasra/kiosk.webp',
        alt: 'The kiosk point-of-sale screen',
        caption: 'Kiosk point-of-sale',
      },
      {
        kind: 'image',
        src: 'projects/sahasra/website.webp',
        alt: 'A temple’s public website built on Sahasra',
        caption: 'A temple’s public website',
      },
    ],
    tone: 'day',
  },
  {
    slug: 'server-ring',
    title: 'The Server Ring',
    subtitle: 'Distributed Message Ordering & Fault-Tolerant Server Ring',
    year: '2025',
    role: 'Systems Engineer',
    status: 'Completed',
    category: 'Distributed Systems',
    summary:
      'Causal and total message ordering across a seven-node, fault-tolerant ring of servers — consistent delivery order no matter how the network scrambles it.',
    stack: ['Java', 'Sockets', 'Concurrency'],
    metric: {
      value: '7',
      label: 'nodes agreeing on one order, even as the network reorders traffic',
    },
    challenge:
      'Networks lie. Messages arrive late, out of order, or not at all. Getting a group of processes to agree on what happened, and in what order, means building those guarantees yourself on top of connections that offer none.',
    approach: [
      {
        title: 'Order from pairwise links',
        detail:
          'Implemented causal ordering and total ordering over pairwise process connections, so delivery order holds regardless of how the underlying network interleaves messages.',
      },
      {
        title: 'A ring that survives losses',
        detail:
          'Built a seven-node ring topology on top of that layer, with failure detection and recovery logic that keeps the ring intact when a node drops out.',
      },
      {
        title: 'Adversarial testing',
        detail:
          'A client harness drives data into the ring and runs automated tests that deliberately reorder and delay traffic, turning correctness into something I could prove rather than hope for.',
      },
    ],
    impact: {
      summary:
        'Delivery order held under deliberately reordered and delayed traffic, and the ring recovered from node failures without operator intervention.',
    },
    highlights: [
      'Causal and total ordering guarantees under arbitrary network reordering',
      'Seven-node ring topology with failure detection and recovery',
      'Automated client harness for data input and adversarial testing',
    ],
    diagram: 'ring',
    tone: 'night',
  },
  {
    slug: 'relay-chat',
    title: 'Whisper Relay',
    subtitle: 'Secure Relay-Based Chat System',
    year: '2025',
    role: 'Protocol Designer',
    status: 'Completed',
    category: 'Networking · Cryptography',
    summary:
      'An end-to-end encrypted chat protocol where the relay server forwards only ciphertext — and is structurally unable to read a single word.',
    stack: ['Java', 'Sockets', 'Applied Cryptography'],
    metric: {
      value: '0',
      label: 'plaintext bytes the relay server can read, by construction',
    },
    challenge:
      'Most chat systems ask you to trust the server in the middle. I wanted a protocol where that trust is unnecessary — where the relay could be fully compromised and still give an attacker nothing worth having.',
    approach: [
      {
        title: 'Keep keys off the relay',
        detail:
          'Encryption and decryption happen only at the clients. The relay holds no key material, so it forwards ciphertext it has no way to interpret.',
      },
      {
        title: 'Authenticate every message',
        detail:
          'Clients verify the sender of each message, which makes tampering evident and rejects replayed traffic instead of silently accepting it.',
      },
      {
        title: 'Forward secrecy by default',
        detail:
          'Ephemeral key exchange means past conversations stay private even if long-term keys are compromised later.',
      },
    ],
    impact: {
      summary:
        'Compromising the relay yields ciphertext and nothing else — the confidentiality of a conversation does not depend on the honesty of the server carrying it.',
    },
    highlights: [
      'Relay forwards ciphertext only — zero-knowledge by construction',
      'Sender authentication with tamper evidence and replay protection',
      'Ephemeral key exchange for forward secrecy',
    ],
    diagram: 'relay',
    tone: 'day',
  },
  {
    slug: 'detection-lab',
    title: 'Night Watch',
    subtitle: 'Security Monitoring Home Lab',
    year: '2026',
    role: 'Detection Engineer',
    status: 'In Progress',
    category: 'Security Monitoring',
    summary:
      'A home security-monitoring lab that streams Windows endpoint telemetry into Splunk and hunts for adversary behavior mapped to MITRE ATT&CK.',
    stack: ['Splunk', 'Sysmon', 'Windows', 'KVM', 'SPL'],
    metric: {
      value: '3',
      label: 'ATT&CK techniques detected, tested, and tuned against noise',
    },
    challenge:
      'Endpoint logs are abundant and nearly useless raw. Turning them into detections means deciding what adversary behavior actually looks like in the data, then proving a rule fires on the attack and stays quiet the rest of the time.',
    approach: [
      {
        title: 'Centralize the telemetry',
        detail:
          'A Windows lab VM forwards Sysmon and Windows Security event logs into a Splunk instance for centralized analysis and alerting.',
      },
      {
        title: 'Write detections against ATT&CK',
        detail:
          'SPL searches target encoded PowerShell (T1059.001), suspicious account creation (T1136), and registry Run-key persistence (T1547.001), each validated against simulated adversary activity.',
      },
      {
        title: 'Tune against the baseline',
        detail:
          'The unglamorous part that matters most: running rules against benign day-to-day activity to cut false positives, then writing up triage findings in incident-report format.',
      },
    ],
    impact: {
      summary:
        'Each detection is backed by both a simulated attack that triggers it and a benign baseline that does not, which is the difference between a rule that looks good and one worth alerting on.',
    },
    highlights: [
      'Sysmon + Windows Security logs centralized in Splunk',
      'Detections mapped to MITRE ATT&CK and tested against simulated attacks',
      'False-positive tuning and incident-report style documentation',
    ],
    diagram: 'pipeline',
    tone: 'night',
  },
];
