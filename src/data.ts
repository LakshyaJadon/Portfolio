export const profile = {
  name: "Lakshya Jadon",
  firstName: "Lakshya",
  lastName: "Jadon",
  title: "Software Developer",
  headline: "MERN Developer · Java & DSA · Open-Source Contributor",
  availability: "Available for Contracts, Internships & Entry-Level Roles",
  workPreference: "Remote · Hybrid · Relocation Open",
  email: "lakshyajadon1104@gmail.com",
  location: "Aligarh, India",
  coords: { lat: 27.8974, lon: 78.088 },
  timezone: "Asia/Kolkata",
  linkedin: "https://www.linkedin.com/in/lakshya-jadon-517597279",
  linkedinHandle: "lakshya-jadon-517597279",
  github: "https://github.com/LakshyaJadon",
  githubHandle: "LakshyaJadon",
  instagram: "https://www.instagram.com/lakshya_jadon_11/",
  instagramHandle: "lakshya_jadon_11",
  avatar: "https://avatars.githubusercontent.com/u/121488676?v=4",
  bio: "BCA undergraduate at Lovely Professional University (8.0 CGPA) building MERN applications, practicing DSA in Java, and contributing across open-source and cloud communities.",
};

export const summary =
  "BCA undergraduate and software developer combining 4+ years of independent client delivery with hands-on MERN development, Java & DSA foundations, and a growing record of open-source and cloud participation.";

export const roles = [
  "Full-Stack MERN Apps",
  "Java & Data Structures",
  "Contract Web Builds",
  "Cloud Fundamentals (GCP)",
  "Open-Source Collaboration",
];

export const recruiterStats = [
  {
    value: 8.0,
    decimals: 1,
    suffix: "",
    label: "Current CGPA",
    sub: "LPU · BCA Computer Science",
    tone: "sage" as const,
  },
  {
    value: 4,
    decimals: 0,
    suffix: "+ yrs",
    label: "Client Delivery",
    sub: "Freelance · 2020 — 2024",
    tone: "coral" as const,
  },
  {
    value: 9,
    decimals: 0,
    suffix: "",
    label: "Verified Credentials",
    sub: "DSA · Hackathons · OSS",
    tone: "iris" as const,
  },
  {
    value: 4,
    decimals: 0,
    suffix: "",
    label: "Key Milestones",
    sub: "GCP Arcade · OSCG · OSCC",
    tone: "amber" as const,
  },
];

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
    badge: "Contract Ready",
    tone: "coral",
    blurb: "Communication and execution habits built across 4+ years of real client work.",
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
    period: "May 2020 — Aug 2024",
    type: "Client Delivery · 4+ Years",
    points: [
      "Delivered structured documents, spreadsheet data analysis, and visual collateral using Microsoft Office (Word, Excel, PowerPoint) and graphic design tools.",
      "Produced presentations, event posters, and social media graphics aligned to client briefs and brand guidelines.",
      "Maintained high accuracy, on-time turnaround, and clear feedback loops across recurring client engagements.",
    ],
    outcome:
      "4+ years of independent client work built dependable requirement scoping, deadline ownership, and clear stakeholder communication.",
  },
];

export const education = {
  school: "Lovely Professional University",
  shortName: "LPU",
  degree: "Bachelor of Computer Applications (BCA) — Computer Science",
  cgpa: "8.0",
  period: "Oct 2024 — Present",
  place: "India",
  coursework: ["C", "Java", "Data Structures & Algorithms", "Web Technologies", "DBMS"],
};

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
    note: "Completed open-source contribution challenge using structured pull-request workflows.",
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
  via?: { label: string; url: string };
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
    via: { label: "apnacollege.in", url: "https://apnacollege.in" },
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
    via: { label: "nhai.org", url: "https://nhai.org" },
  },
  {
    title: "9 to 5 Quiz",
    org: "International Management Institute (IMI), New Delhi",
    type: "Participation",
    kind: "quiz",
    via: { label: "unstop.com", url: "https://unstop.com" },
  },
  {
    title: "CortexR — The AI Intelligence Quiz",
    org: "Redrhino Digital · Assessment Track",
    type: "Participation",
    kind: "ai",
    via: { label: "unstop.com", url: "https://unstop.com" },
  },
  {
    title: "Nerds AI Quest 1.0",
    org: "Nerds Room",
    type: "Participation",
    kind: "ai",
    via: { label: "unstop.com", url: "https://unstop.com" },
  },
  {
    title: "Nerds AI Quest 2.0",
    org: "Nerds Room",
    type: "Participation",
    kind: "quiz",
  },
];

export const marqueeItems = [
  "MERN Stack",
  "Java & DSA",
  "JavaScript ES6+",
  "C Programming",
  "Google Cloud Labs",
  "Open Source",
  "Git & GitHub",
  "DBMS",
  "Responsive UI",
  "Technical Documentation",
];
