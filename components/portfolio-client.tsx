"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/components/portfolio/constants";
import { Navbar } from "@/components/portfolio/navbar";
import { HeroSection } from "@/components/portfolio/hero-section";
import { AboutSection } from "@/components/portfolio/about-section";
import { SkillsSection } from "@/components/portfolio/skills-section";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { JourneySection } from "@/components/portfolio/journey-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import type { PortfolioData } from "@/lib/portfolio";

type PortfolioClientProps = {
  data: PortfolioData;
};

export function PortfolioClient({ data }: PortfolioClientProps) {
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 },
    );

    navItems.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-shell">
      <Navbar
        name={data.personalInfo.name}
        cvPath={`/${data.personalInfo.cv}`}
        activeSection={active}
        scrolled={scrolled}
        items={navItems}
      />

      <main>
        <HeroSection name={data.personalInfo.name} title={data.personalInfo.title} />
        <AboutSection title={data.about.title} paragraphs={data.about.description} />
        <SkillsSection
          title={data.skills.title}
          frontend={data.skills.frontend}
          backend={data.skills.backend}
          tools={data.skills.tools}
        />
        <ProjectsSection projects={data.projects} />
        <JourneySection />
        <ContactSection contact={data.contact} />
      </main>
    </div>
  );
}
