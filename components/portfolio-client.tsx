"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/components/portfolio/constants";
import { Navbar } from "@/components/portfolio/navbar";
import { HeroSection } from "@/components/portfolio/hero-section";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { AboutSection } from "@/components/portfolio/about-section";
import { SkillsSection } from "@/components/portfolio/skills-section";
import { JourneySection } from "@/components/portfolio/journey-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { CommandPalette } from "@/components/portfolio/command-palette";
import { ScrollProgressRail } from "@/components/portfolio/motion-primitives";
import type { PortfolioData } from "@/lib/portfolio";

type PortfolioClientProps = {
  data: PortfolioData;
};

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  return tag === "input" || tag === "textarea" || tag === "select" || target.isContentEditable;
}

export function PortfolioClient({ data }: PortfolioClientProps) {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const updateFromScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20);

      if (scrollY < 160) {
        setActive("");
        return;
      }

      const nearBottom =
        scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActive(navItems[navItems.length - 1].id);
        return;
      }

      const probeY = scrollY + window.innerHeight * 0.35;
      let current = "";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= probeY) {
          current = item.id;
        }
      }
      setActive(current);
    };

    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll, { passive: true });
    updateFromScroll();
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const isModK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (isModK) {
        event.preventDefault();
        setCommandOpen((open) => !open);
        return;
      }

      if (event.key === "Escape" && commandOpen) {
        event.preventDefault();
        setCommandOpen(false);
        return;
      }

      if (isEditableTarget(event.target) || commandOpen || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      if (event.key === "/") {
        event.preventDefault();
        setCommandOpen(true);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen]);

  const cvPath = `/${data.personalInfo.cv}`;

  return (
    <div className="kinetic-shell min-h-screen">
      <ScrollProgressRail />

      <Navbar
        name={data.personalInfo.name}
        cvPath={cvPath}
        activeSection={active}
        scrolled={scrolled}
        items={navItems}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main>
        <HeroSection
          name={data.personalInfo.name}
          title={data.personalInfo.title}
          cvPath={cvPath}
        />
        <ProjectsSection projects={data.projects} />
        <AboutSection title={data.about.title} paragraphs={data.about.description} />
        <SkillsSection
          title={data.skills.title}
          frontend={data.skills.frontend}
          backend={data.skills.backend}
          tools={data.skills.tools}
        />
        <JourneySection />
        <ContactSection contact={data.contact} />
      </main>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        cvPath={cvPath}
        githubUrl={data.contact.socials.github}
        email={data.contact.socials.email}
      />
    </div>
  );
}
