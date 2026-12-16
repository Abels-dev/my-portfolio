"use client";

import { motion, useReducedMotion, useScroll } from "framer-motion";
import { useRef } from "react";
import { journey } from "@/components/portfolio/constants";

export function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  return (
    <section
      id="journey"
      className="mx-auto w-[min(1180px,calc(100%-2rem))] border-t border-[var(--border)] py-16 md:py-24"
    >
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-[var(--accent)]">04 // TIMELINE</span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
            Experience &amp; Engineering Journey
          </h2>
        </div>
        <span className="font-mono text-xs text-[var(--muted)]">2023 — PRESENT</span>
      </div>

      <div ref={containerRef} className="relative pl-7 sm:pl-10">
        {/* Static track */}
        <div
          aria-hidden
          className="absolute top-2 bottom-2 left-2.5 w-px bg-[var(--border-strong)] sm:left-3.5"
        />

        {/* Scroll-drawn active progress spine */}
        {!prefersReduced ? (
          <motion.div
            aria-hidden
            style={{ scaleY: scrollYProgress }}
            className="absolute top-2 bottom-2 left-2.5 w-[2px] origin-top bg-[var(--accent)] sm:left-3.5"
          />
        ) : null}

        <div className="space-y-6">
          {journey.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6"
            >
              {/* Node dot on spine */}
              <span
                aria-hidden
                className="absolute top-7 -left-[22px] h-3 w-3 rounded-full border-2 border-[var(--bg)] bg-[var(--accent)] sm:-left-[30px]"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                  {item.year}
                </span>
                <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">
                  {item.roleType}
                </span>
              </div>

              <h3 className="mt-2 text-lg font-semibold text-[var(--text)] sm:text-xl">
                {item.title}
              </h3>

              {item.text ? (
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.text}</p>
              ) : null}

              {item.highlights && item.highlights.length > 0 ? (
                <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-4">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
