export const profile = {
  name: "Lakshya Jadon",
  firstName: "Lakshya",
  lastName: "Jadon",
  title: "Software Developer",
  headline: "BCA Student · Web Development · Freelance Client Work",
  availability: "Available for Contracts, Internships & Entry-Level Roles",
  workPreference: "Remote · Hybrid · Relocation Open",
  email: "lakshyajadon1104@gmail.com",
  location: "Aligarh, India",
  linkedin: "https://www.linkedin.com/in/lakshya-jadon-517597279",
  linkedinHandle: "lakshya-jadon-517597279",
  github: "https://github.com/LakshyaJadon",
  githubHandle: "LakshyaJadon",
  avatar: "https://avatars.githubusercontent.com/u/121488676?v=4",
  bio: "BCA student at Lovely Professional University building web apps and doing freelance digital work.",
};

export const education = {
  school: "Lovely Professional University",
  shortName: "LPU",
  degree: "Bachelor of Computer Applications (BCA) — Computer Science",
  cgpa: "8.0",
  period: "Oct 2024 — Present",
  place: "India",
  coursework: ["C", "Java", "Data Structures & Algorithms", "Web Technologies", "DBMS"],
};

export const summary =
  "I’m a BCA student building web apps. My freelance client work from 2021–2026 has included Excel sheets, presentations, graphic design, basic web pages, and related online services.";

export type SkillGroup = {
  id: "web" | "languages" | "core" | "tools" | "professional";
  title: string;
  badge: string;
  tone: "coral" | "sage" | "iris" | "amber";
  blurb: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "web",
    title: "Web & Full-Stack",
    badge: "Primary Stack",
    tone: "coral",
    blurb: "Responsive interfaces wired to clean REST APIs and document databases.",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MERN Stack",
    ],
  },
  {
    id: "languages",
    title: "Core Programming",
    badge: "Foundations",
    tone: "iris",
    blurb: "Strongly typed and procedural languages behind problem solving and backend logic.",
    items: ["Java", "C", "Backend Programming"],
  },
  {
    id: "core",
    title: "CS Fundamentals",
    badge: "Engineering Base",
    tone: "sage",
    blurb: "Algorithmic thinking, data modeling, and responsive system architecture.",
    items: ["Data Structures & Algorithms", "DBMS", "Responsive Design"],
  },
  {
    id: "tools",
    title: "Workflow & Cloud",
    badge: "Daily Tools",
    tone: "amber",
    blurb: "Version control, collaborative branching, and hands-on cloud labs.",
    items: ["Git", "GitHub", "Google Cloud Labs"],
  },
  {
    id: "professional",
    title: "Client & Team Delivery",
    badge: "Freelance",
    tone: "coral",
    blurb: "Freelance client work from 2021–2026 across spreadsheets, presentations, design, and basic web pages.",
    items: [
      "Problem-Solving",
      "Leadership",
      "Documentation",
      "Open Source Collaboration",
      "Technical Report Writing",
    ],
  },
];
export const mern = [
  { letter: "M", name: "MongoDB", role: "Database", tone: "sage" as const },
  { letter: "E", name: "Express", role: "API Layer", tone: "amber" as const },
  { letter: "R", name: "React", role: "Interface", tone: "iris" as const },
  { letter: "N", name: "Node.js", role: "Runtime", tone: "coral" as const },
];

export type ExperienceItem = {
  role: string;
  org: string;
  place: string;
  period: string;
  type: string;
  points: string[];
  outcome?: string;
};

export const experience: ExperienceItem[] = [
  {
    role: "Assistant Administrator",
    org: "Globe Creation",
    place: "Aligarh, India",
    period: "Sep 2024 — Dec 2024",
    type: "Operations & Coordination",
    points: [
      "Coordinated cross-functional teams to keep operational schedules and client deliverables on track.",
      "Managed cash reconciliation, daily reporting, and structured internal documentation.",
      "Supported day-to-day administrative operations and leadership decision-making workflows.",
    ],
  },
  {
    role: "Independent Freelancer",
    org: "Self-Employed",
    place: "Aligarh, India",
    period: "2021 — 2026",
    type: "Freelance Client Work",
    points: [
      "Provided client services across Excel sheets, PowerPoint presentations, graphic design, basic web pages, and related online services.",
    ],
  },
];

export const tracks = [
  {
    title: "MERN Web Applications",
    tag: "Full-Stack",
    desc: "Responsive React interfaces paired with Express REST APIs, Node.js services, and MongoDB schemas.",
    chips: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    title: "DSA & Algorithmic Thinking",
    tag: "Problem Solving",
    desc: "Practicing core data structures and algorithmic patterns in Java and C for reliable, maintainable code.",
    chips: ["Java", "C", "Arrays → Graphs"],
  },
  {
    title: "Cloud & Open Source",
    tag: "Community",
    desc: "Completing Google Cloud Arcade hands-on labs and collaborating in global open-source cohorts.",
    chips: ["GCP", "Git", "OSS"],
  },
];

export const awards = [
  {
    name: "OSCC-2026",
    date: "April 2026",
    tag: "Open Source",
    note: "Participated in the open-source contribution challenge using structured pull-request workflows.",
  },
  {
    name: "Open Source Connect Global",
    date: "April 2026",
    tag: "Open Source",
    note: "Global cohort connecting contributors with active open-source maintainers.",
  },
  {
    name: "Google Cloud Arcade Program",
    date: "January 2026",
    tag: "Cloud · GCP",
    note: "Hands-on Google Cloud skill badges and practical infrastructure labs.",
  },
  {
    name: "Sigma 6.0",
    date: "November 2024",
    tag: "Career Program",
    note: "Structured career-readiness and professional engineering foundation track.",
  },
];

export type Certificate = {
  title: string;
  org: string;
  type: "Participation" | "Completion" | "Contributor";
  kind: "quiz" | "ai" | "med" | "road" | "oss" | "workshop" | "course";
  date?: string;
  team?: string;
  certId?: string;
  note?: string;
};

export const certificates: Certificate[] = [
  {
    title: "Open Source Connect Global 2026",
    org: "OSCG · with Zulip, NexFellow & Phicsit",
    type: "Contributor",
    kind: "oss",
    date: "5–25 Feb 2026",
    note: "Active participation and contributions as a Contributor across the global cohort.",
  },
  {
    title: "AI-Driven Systems for Open Source Collaboration",
    org: "OSCG Technical Workshop · Speaker: Sebastiano Fuccio",
    type: "Participation",
    kind: "workshop",
    date: "3 Mar 2026",
  },
  {
    title: "Alpha — DSA with Java",
    org: "Apna College · Shraddha Khapra",
    type: "Completion",
    kind: "course",
    certId: "69352521c7aeea786f005e86",
    note: "Completed the full Alpha Data Structures & Algorithms curriculum in Java.",
  },
  {
    title: "Oncoquest 2025",
    org: "HSpectrum · Nurture Oncology · Medusane",
    type: "Participation",
    kind: "med",
    team: "Team CodeHunter",
    note: "International oncology ideathon focused on MedTech innovation.",
  },
  {
    title: "National Road Safety Hackathon 2025",
    org: "NHAI + HOAI · Ministry of Road Transport & Highways",
    type: "Participation",
    kind: "road",
  },
  {
    title: "9 to 5 Quiz",
    org: "International Management Institute (IMI), New Delhi",
    type: "Participation",
    kind: "quiz",
  },
  {
    title: "CortexR — The AI Intelligence Quiz",
    org: "Redrhino Digital · Assessment Track",
    type: "Participation",
    kind: "ai",
  },
  {
    title: "Nerds AI Quest 1.0",
    org: "Nerds Room",
    type: "Participation",
    kind: "ai",
  },
  {
    title: "Nerds AI Quest 2.0",
    org: "Nerds Room",
    type: "Participation",
    kind: "quiz",
  },
];
