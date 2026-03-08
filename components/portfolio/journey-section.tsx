"use client";

import { motion } from "framer-motion";
import { journey, sectionMotion } from "@/components/portfolio/constants";

export function JourneySection() {
  return (
    <motion.section
      id="journey"
      className="section container"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionMotion}
    >
      <h2>My Journey</h2>
      <div className="timeline">
        {journey.map((item) => (
          <div className="timeline-item" key={item.year}>
            <div className="dot" />
            <div>
              <h3>{item.year}</h3>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
