"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BriefcaseBusiness, Code2, Layers } from "lucide-react";
import type { PortfolioData } from "@/lib/portfolio";
import { sectionMotion } from "@/components/portfolio/constants";

type SkillsSectionProps = {
  title: string;
  frontend: PortfolioData["skills"]["frontend"];
  backend: PortfolioData["skills"]["backend"];
};

export function SkillsSection({ title, frontend, backend }: SkillsSectionProps) {
  const groupedSkills = [
    { title: "Frontend", icon: <Code2 size={18} />, items: frontend },
    { title: "Backend", icon: <Layers size={18} />, items: backend },
    {
      title: "Tools",
      icon: <BriefcaseBusiness size={18} />,
      items: [
        { name: "Git", icon: "" },
        { name: "Docker", icon: "" },
        { name: "Linux", icon: "" },
        { name: "Postman", icon: "" },

      ],
    },
  ];

  return (
    <motion.section
      id="skills"
      className="section container"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionMotion}
    >
      <h2>{title}</h2>
      <div className="skill-grid">
        {groupedSkills.map((group) => (
          <article key={group.title} className="skill-card">
            <div className="skill-title">
              {group.icon}
              <h3>{group.title}</h3>
            </div>
            <div className="tag-list">
              {group.items.map((item) => (
                <span className="tag" key={`${group.title}-${item.name}`}>
                  {item.icon ? (
                    <Image
                      src={`/${item.icon}`}
                      alt=""
                      width={14}
                      height={14}
                      className="skill-item-icon"
                      aria-hidden
                    />
                  ) : null}
                  {item.name}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
