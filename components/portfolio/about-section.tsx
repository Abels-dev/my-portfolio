"use client";

import { motion, useReducedMotion } from "framer-motion";

type AboutSectionProps = {
  title: string;
  paragraphs: string[];
};

export function AboutSection({ title, paragraphs }: AboutSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="mx-auto w-[min(1180px,calc(100%-2rem))] border-t border-[var(--border)] py-16 md:py-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Sticky Left Column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <span className="font-mono text-xs text-[var(--accent)]">02 // {title.toUpperCase()}</span>
            <h2 className="mt-2 text-3xl leading-tight font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
              Frontend curiosity turned into full-stack systems.
            </h2>

            <div className="mt-6 grid grid-cols-3 gap-2.5 font-mono">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5">
                <span className="block text-base font-semibold text-[var(--text)]">4+</span>
                <span className="text-[10px] text-[var(--muted)]">Shipped Builds</span>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5">
                <span className="block text-base font-semibold text-[var(--text)]">AI+MV3</span>
                <span className="text-[10px] text-[var(--muted)]">Automation</span>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5">
                <span className="block text-base font-semibold text-[var(--text)]">Offline</span>
                <span className="text-[10px] text-[var(--muted)]">PWA Sync</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scrolling Narrative Column */}
        <div className="space-y-5 lg:col-span-7">
          {paragraphs.map((paragraph, index) => (
            <motion.p
              key={paragraph}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-sm leading-relaxed sm:text-base ${
                index === 0 ? "text-[var(--text)] font-medium" : "text-[var(--muted)]"
              }`}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
