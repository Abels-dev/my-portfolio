export type SkillItem = {
  name: string;
  icon: string;
};

export type ProjectItem = {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  links?: {
    github?: string;
    live?: string;
  };
};

export type PortfolioData = {
  personalInfo: {
    name: string;
    title: string;
    cv: string;
  };
  about: {
    title: string;
    description: string[];
  };
  skills: {
    title: string;
    frontend: SkillItem[];
    backend: SkillItem[];
    tools?: SkillItem[];
  };
  projects: ProjectItem[];
  contact: {
    title: string;
    description: string;
    socials: {
      github: string;
      linkedin: string;
      email: string;
      instagram?: string;
      telegram?: string;
      twitter?: string;
    };
  };
};
