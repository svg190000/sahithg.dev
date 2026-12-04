export const profile = {
  firstName: 'Sahith',
  lastName: 'Gullapalli',
  role: 'Software Engineer',
  school: 'The University of Texas at Dallas',
  location: 'Dallas & Richmond, Texas',
  email: 'sahith.gullapalli433@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sahith-gullapalli',
  github: '',
  resume: `${import.meta.env.BASE_URL}Sahith_Gullapalli_SWE.pdf`,
  nowBuilding: 'Sahasra, a multi-tenant SaaS platform for temples',
};

export type SkillChapter = {
  id: 'build' | 'understand' | 'protect';
  /** Short name, also what the "view as code" panel lists. */
  group: string;
  kicker: string;
  headline: string;
  purpose: string;
  items: string[];
  /** How I actually use these, shown when the chapter is opened. */
  notes: string;
  /** The projects that prove it, by slug. */
  projects: string[];
  /** Tools that also belong to another chapter, so hovering one can light the other. */
  kin: Record<string, SkillChapter['id'][]>;
};

/**
 * Three chapters of a field journal: what I build with, what I understand underneath it, and
 * what I protect it with. No levels or percentages on purpose; the notes and projects are the proof.
 */
export const skills: SkillChapter[] = [
  {
    id: 'build',
    group: 'Build',
    kicker: 'Application engineering',
    headline: 'Building things that scale.',
    purpose: 'From the first component to a deployed production system.',
    items: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Stripe API', 'Docker', 'Cloud Run'],
    notes:
      'Sahasra is where these come together: a React and TypeScript front end, a Node and Express API over Postgres on Supabase, Stripe for tenant payouts, and a Docker image running on Cloud Run. I like owning the whole path, from the component to the container.',
    projects: ['sahasra'],
    kin: {
      PostgreSQL: ['understand', 'protect'],
      Express: ['protect'],
      Supabase: ['protect'],
      'Stripe API': ['protect'],
    },
  },
  {
    id: 'understand',
    group: 'Understand',
    kicker: 'Systems',
    headline: 'Under the hood.',
    purpose: 'The fundamentals behind reliable software.',
    items: ['Java', 'Python', 'SQL', 'Distributed Systems', 'Concurrency', 'Fault Tolerance', 'Multi-Tenant Architecture'],
    notes:
      'I learn a thing best by building the hard part by hand: a fault-tolerant server ring in Java with sockets and threads, and the tenancy rules behind Sahasra. Java carries the systems work; SQL and Python cover the data and the glue around it.',
    projects: ['server-ring', 'sahasra'],
    kin: {
      Java: ['protect'],
      SQL: ['build'],
      'Multi-Tenant Architecture': ['build', 'protect'],
    },
  },
  {
    id: 'protect',
    group: 'Protect',
    kicker: 'Security',
    headline: 'Built to be secure.',
    purpose: 'Defensive engineering, detection, and applied security.',
    items: ['Splunk', 'Sysmon', 'MITRE ATT&CK', 'Wireshark', 'RBAC', 'Applied Cryptography'],
    notes:
      'Security is part of the design, not a layer on top: tenant isolation enforced twice and role-based access in Sahasra, an authenticated, encrypted relay in Whisper Relay, and in Night Watch, endpoint telemetry flowing into Splunk with detections mapped to MITRE ATT&CK.',
    projects: ['detection-lab', 'relay-chat', 'sahasra'],
    kin: {
      RBAC: ['build', 'understand'],
      'Applied Cryptography': ['understand'],
      Wireshark: ['understand'],
    },
  },
];

export const alsoSkills = [
  'Vite',
  'React Router',
  'Material UI',
  'REST',
  'JWT auth',
  'Vitest',
  'CI/CD',
  'Git',
  'Linux',
  'tcpdump',
  'JavaScript',
  'HTML / CSS',
  'C#',
  'C++',
];

/** Oldest first. `state` is where the tree has got to: grown, growing now, or still to come. */
export const timeline: {
  when: string;
  title: string;
  place: string;
  note: string;
  state: 'done' | 'now' | 'next';
}[] = [
  {
    when: '2014 — Present',
    title: 'Volunteer & Member',
    place: 'Sai Durga Shiva Vishnu Mandir',
    note: 'Coordinated resources and scheduling for community events — including gatherings of 200+ attendees. The place that, years later, would inspire Sahasra.',
    state: 'done',
  },
  {
    when: '2023 — 2025',
    title: 'Independent Cybersecurity Study',
    place: 'Google Cybersecurity Professional Certificate',
    note: 'Security frameworks, SIEM fundamentals, TCP/IP and OSI analysis, and the Linux command line — laying the groundwork for graduate study.',
    state: 'done',
  },
  {
    when: 'Dec 2023',
    title: 'B.S. Computer Science',
    place: 'The University of Texas at Dallas',
    note: 'Where the fundamentals were forged: data structures, algorithms, object-oriented design, and far too many late nights in the ECS building.',
    state: 'done',
  },
  {
    when: '2026 — Present',
    title: 'Founder & Developer',
    place: 'Sahasra Systems',
    note: 'Designing, shipping, and hardening a production multi-tenant SaaS platform end-to-end — from Postgres row-level security to Stripe Connect payouts.',
    state: 'now',
  },
  {
    when: 'May 2027',
    title: 'M.S. Computer Science, Cybersecurity Track',
    place: 'The University of Texas at Dallas',
    note: 'Advanced Operating Systems, Computer Networks, Data & Application Security, Information Security, Network Security. CompTIA Security+ scheduled for Spring 2027.',
    state: 'next',
  },
];
