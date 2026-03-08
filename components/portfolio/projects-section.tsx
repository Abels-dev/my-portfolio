"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Github } from "lucide-react";
import type { PortfolioData } from "@/lib/portfolio";
import { sectionMotion } from "@/components/portfolio/constants";

type ProjectsSectionProps = {
  projects: PortfolioData["projects"];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <motion.section
      id="projects"
      className="section container"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={sectionMotion}
    >
      <h2>My Projects</h2>
      <div className="project-grid">
        {projects.map((project) => (
          <motion.article
            key={project.title}
            className="project-card"
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{ duration: 0.2 }}
          >
            <div className="project-image-wrap">
              <Image
                src={`/${project.image}`}
                alt={`${project.title} screenshot`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <div className="project-body">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="project-stack">{project.techStack.join(" · ")}</p>
              <div className="project-links">
                <Link href={project.links.live} target="_blank" className="link-btn primary">
                  Live Preview
                </Link>
                <Link href={project.links.github} target="_blank" className="link-btn">
                  <Github size={14} /> Code
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
