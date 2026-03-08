"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { sectionMotion } from "@/components/portfolio/constants";

type HeroSectionProps = {
  name: string;
  title: string;
};

export function HeroSection({ name, title }: HeroSectionProps) {
  return (
    <section className="hero container" id="top">
      <motion.div initial="hidden" animate="show" variants={sectionMotion}>
        <div className="hero-avatar">
          <Image src="/images/profile.png" alt="Profile of Abel Getachew" width={88} height={88} />
        </div>
        <h1>{name}</h1>
        <p className="hero-role">{title}</p>
        <p className="hero-tagline">I build modern web applications with clean architecture.</p>
        <div className="hero-actions">
          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a href="/CV/Abel-CV.pdf" className="primary-btn cv-btn" download>
            Download CV
          </a>
        </div>
      </motion.div>
    </section>
  );
}
