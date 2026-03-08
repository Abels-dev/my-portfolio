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

export const journey = [
  { year: "2025 - Present", text: "Full-Stack Developer at Nexus Technology" },
  { year: "2025", text: "Full-Stack Developer Intern at Nexus Technology" },
  { year: "2024", text: "Started learning Web Development" },
  { year: "2023", text: "Joined Computer Science Department at Addis Ababa University" },
];

export const sectionMotion = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};
