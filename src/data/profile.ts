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

/** Three groups, each with a line on what I actually use it for. The long tail lives in `alsoSkills`. */
export const skills: { group: string; purpose: string; items: string[] }[] = [
  {
    group: 'Shipping products',
    purpose: 'Full-stack delivery, from the first component to a deployed container',
    items: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Stripe API', 'Docker', 'Cloud Run'],
  },
  {
    group: 'Systems & fundamentals',
    purpose: 'Concurrency, distribution, and the languages underneath them',
    items: ['Java', 'Python', 'SQL', 'Distributed Systems', 'Concurrency', 'Fault Tolerance', 'Multi-Tenant Architecture'],
  },
  {
    group: 'Security',
    purpose: 'Defensive design while building, detection engineering in the lab',
    items: ['Splunk', 'Sysmon', 'MITRE ATT&CK', 'Wireshark', 'RBAC', 'Applied Cryptography'],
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
