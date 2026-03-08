"use client";

import { motion } from "framer-motion";
import { sectionMotion } from "@/components/portfolio/constants";

type AboutSectionProps = {
  title: string;
  paragraphs: string[];
};

export function AboutSection({ title, paragraphs }: AboutSectionProps) {
  return (
    <motion.section
      id="about"
      className="section container"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionMotion}
    >
      <h2>{title}</h2>
      <div className="content-box">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </motion.section>
  );
}
