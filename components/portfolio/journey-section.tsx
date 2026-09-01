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
      <h2>My Journey & Experience</h2>
      <div className="timeline">
        {journey.map((item) => (
          <div className="timeline-item" key={item.title}>
            <div className="dot" />
            <div className="timeline-content">
              <div className="timeline-header">
                <h3>{item.title}</h3>
                <span className="timeline-year">{item.year}</span>
              </div>
              {item.text && <p>{item.text}</p>}
              {item.highlights && item.highlights.length > 0 && (
                <ul className="timeline-highlights">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
