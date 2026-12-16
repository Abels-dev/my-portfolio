export type NavItem = {
  id: string;
  index: string;
  label: string;
};

export const navItems: NavItem[] = [
  { id: "projects", index: "01", label: "Work" },
  { id: "about", index: "02", label: "About" },
  { id: "skills", index: "03", label: "Stack" },
  { id: "journey", index: "04", label: "Journey" },
  { id: "contact", index: "05", label: "Contact" },
];

export type JourneyItem = {
  year: string;
  title: string;
  roleType: string;
  text?: string;
  highlights?: string[];
};

export const journey: JourneyItem[] = [
  {
    year: "2025 — Present",
    title: "Full-Stack Developer — Nexus Technology",
    roleType: "Production",
    text: "Building production web applications, AI automation tools, and enterprise SaaS solutions.",
    highlights: [
      "AI & Workflow Automation: Engineered job aggregation and smart filtering pipelines with LLM-powered proposal generation and a Manifest V3 browser extension for automated form population.",
      "Enterprise Engagement Suite: Developed full-stack modules for employee wellness tracking, company feed interactions, and customizable survey engines.",
      "Project Management: Built backend REST APIs, data models, and status workflows for Kanban boards and task lifecycle tracking.",
    ],
  },
  {
    year: "2025",
    title: "Full-Stack Intern — Nexus Technology",
    roleType: "Internship",
    text: "Contributed to frontend feature development, API integration, and relational database schema design across client applications.",
  },
  {
    year: "2024",
    title: "Full-Stack Engineering & Personal Systems",
    roleType: "Projects",
    text: "Engineered full-stack applications with Next.js, NestJS, React, Node.js, and PostgreSQL, focusing on offline-first architectures and clean system design.",
  },
  {
    year: "2023 — 2026",
    title: "Computer Science — Addis Ababa University",
    roleType: "Education",
    text: "Studying computer science foundations, algorithms, database systems, and software engineering principles.",
  },
];

export const skillInsights: Record<string, { note: string; shippedIn: string[] }> = {
  TypeScript: {
    note: "Shared type contracts across UI, NestJS services, and Prisma models.",
    shippedIn: ["GymTrack", "Nexus AI Pipeline"],
  },
  JavaScript: {
    note: "Chrome Manifest V3 scripting and dynamic frontend interactions.",
    shippedIn: ["ReadNest", "Nexus MV3 Extension"],
  },
  React: {
    note: "Interactive component systems and optimistic client state.",
    shippedIn: ["GymTrack", "Charity Platform", "Nexus SaaS"],
  },
  NextJs: {
    note: "App Router, SSR/RSC rendering, and offline-capable PWA delivery.",
    shippedIn: ["GymTrack", "Portfolio"],
  },
  Tailwind: {
    note: "Consistent design tokens and responsive layout craft.",
    shippedIn: ["GymTrack", "Charity Platform", "Portfolio"],
  },
  VueJs: {
    note: "Modular enterprise engagement and survey views.",
    shippedIn: ["Nexus Engagement Suite"],
  },
  HTML: {
    note: "Semantic accessible document structure.",
    shippedIn: ["ReadNest", "Nexus MV3 Extension"],
  },
  Css: {
    note: "Custom layout systems, motion variables, and fluid scaling.",
    shippedIn: ["ReadNest", "Portfolio"],
  },
  NestJS: {
    note: "Modular REST controllers, guards, and workout sync services.",
    shippedIn: ["GymTrack", "Nexus SaaS"],
  },
  NodeJs: {
    note: "Background workflow workers, scrapers, and API runtimes.",
    shippedIn: ["Charity Platform", "Nexus AI Pipeline", "ReadNest"],
  },
  "Express Js": {
    note: "RBAC middleware, REST routing, and Chapa webhook handling.",
    shippedIn: ["Charity Platform", "ReadNest"],
  },
  PostgreSQL: {
    note: "Transactional relational storage and indexed query performance.",
    shippedIn: ["GymTrack", "Nexus SaaS"],
  },
  MySQL: {
    note: "Campaign, user role, and verified donation ledgers.",
    shippedIn: ["Charity Platform"],
  },
  Prisma: {
    note: "Type-safe migrations and schema modeling across Postgres & MySQL.",
    shippedIn: ["GymTrack", "Charity Platform"],
  },
  MongoDB: {
    note: "Flexible book metadata and genre recommendation queries.",
    shippedIn: ["ReadNest"],
  },
  Git: {
    note: "Feature branching, reviews, and clean release history.",
    shippedIn: ["All Repositories"],
  },
  Docker: {
    note: "Reproducible database environments and service containers.",
    shippedIn: ["GymTrack", "Nexus SaaS"],
  },
  Postman: {
    note: "Endpoint contract testing and payment webhook replay.",
    shippedIn: ["GymTrack", "Charity Platform"],
  },
};
