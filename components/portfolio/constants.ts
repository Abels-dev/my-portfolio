export type NavItem = {
  id: string;
  label: string;
};

export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export type JourneyItem = {
  year: string;
  title: string;
  text?: string;
  highlights?: string[];
};

export const journey: JourneyItem[] = [
  {
    year: "2025 - Present",
    title: "Full-Stack Developer — Nexus Technology",
    text: "Building production web applications, AI automation tools, and enterprise SaaS solutions.",
    highlights: [
      "AI & Workflow Automation: Engineered job aggregation and smart filtering pipelines with LLM-powered proposal generation and a Manifest V3 browser extension for automated form population.",
      "Enterprise Engagement Suite: Developed full-stack modules for employee wellness tracking, company feed interactions, and customizable survey engines.",
      "Project Management: Built backend REST APIs, data models, and status workflows for Kanban boards and task lifecycle tracking."
    ]
  },
  {
    year: "2025",
    title: "Full-Stack Intern — Nexus Technology",
    text: "Contributed to frontend feature development, API integration, and relational database schema design across client applications."
  },
  {
    year: "2024",
    title: "Full-Stack Engineering & Personal Projects",
    text: "Engineered full-stack applications with Next.js, NestJS, React, Node.js, and PostgreSQL, focusing on offline-first architectures and clean system design."
  },
  {
    year: "2023 - Present",
    title: "Computer Science — Addis Ababa University",
    text: "Studying computer science foundations, algorithms, database systems, and software engineering principles."
  },
];

export const sectionMotion = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};
