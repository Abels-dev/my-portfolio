"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BriefcaseBusiness, Code2, Layers } from "lucide-react";
import { useState } from "react";
import type { PortfolioData, SkillItem } from "@/lib/portfolio";
import { skillInsights } from "@/components/portfolio/constants";

type SkillsSectionProps = {
  title: string;
  frontend: PortfolioData["skills"]["frontend"];
  backend: PortfolioData["skills"]["backend"];
  tools?: PortfolioData["skills"]["tools"];
};

function SkillPill({
  item,
  isSelected,
  prefersReduced,
  onSelect,
}: {
  item: SkillItem;
  isSelected: boolean;
  prefersReduced: boolean | null;
  onSelect: (name: string) => void;
}) {
  return (
    <motion.button
      type="button"
      whileTap={prefersReduced ? undefined : { scale: 0.94 }}
      transition={{ type: "spring", stiffness: 450, damping: 24 }}
      onMouseEnter={() => onSelect(item.name)}
      onClick={() => onSelect(item.name)}
      className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
        isSelected
          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)] font-semibold"
          : "border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--border-strong)]"
      }`}
    >
      {item.icon ? (
        <span className="inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-white/95 p-0.5">
          <Image
            src={`/${item.icon}`}
            alt=""
            width={12}
            height={12}
            className="h-3 w-3 object-contain"
            aria-hidden
          />
        </span>
      ) : null}
      <span>{item.name}</span>
    </motion.button>
  );
}

export function SkillsSection({ title, frontend, backend, tools = [] }: SkillsSectionProps) {
  const [selectedSkill, setSelectedSkill] = useState("TypeScript");
  const [mobileTab, setMobileTab] = useState(0);
  const prefersReduced = useReducedMotion();

  const groups = [
    { short: "Frontend", label: "Frontend & UI", icon: <Code2 size={16} />, items: frontend },
    { short: "Backend", label: "Backend & Data", icon: <Layers size={16} />, items: backend },
    { short: "Tools", label: "Tools & Workflow", icon: <BriefcaseBusiness size={16} />, items: tools },
  ];

  const activeGroup = groups[mobileTab] ?? groups[0];
  const activeInfo = skillInsights[selectedSkill];

  const handleMobileTabChange = (index: number) => {
    setMobileTab(index);
    const nextGroup = groups[index];
    if (nextGroup && !nextGroup.items.some((item) => item.name === selectedSkill)) {
      if (nextGroup.items[0]) {
        setSelectedSkill(nextGroup.items[0].name);
      }
    }
  };

  return (
    <section
      id="skills"
      className="mx-auto w-[min(1180px,calc(100%-2rem))] border-t border-[var(--border)] py-16 md:py-24"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-[var(--accent)]">03 // CAPABILITIES</span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
            {title} &amp; Engineering Stack
          </h2>
        </div>
        <p className="font-mono text-xs text-[var(--muted)]">
          <span className="hidden md:inline">Hover or click a technology to see how I use it</span>
          <span className="md:hidden">Switch tabs &amp; tap any technology for details below</span>
        </p>
      </div>

      {/* Mobile Tabbed View (< md) */}
      <div className="md:hidden">
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mb-3 grid grid-cols-3 gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-1"
        >
          {groups.map((group, idx) => {
            const active = mobileTab === idx;
            return (
              <button
                key={group.short}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleMobileTabChange(idx)}
                className={`relative cursor-pointer rounded-full py-2 text-xs font-medium transition-colors ${
                  active ? "text-[var(--accent-fg)] font-semibold" : "text-[var(--muted)]"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="skills-mobile-tab"
                    className="absolute inset-0 rounded-full bg-[var(--accent)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">{group.short}</span>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGroup.label}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="flex flex-wrap gap-2"
            >
              {activeGroup.items.map((item) => (
                <SkillPill
                  key={`${activeGroup.label}-${item.name}`}
                  item={item}
                  isSelected={selectedSkill === item.name}
                  prefersReduced={prefersReduced}
                  onSelect={setSelectedSkill}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Desktop 3-Column Grid (md+) */}
      <div className="hidden gap-5 md:grid md:grid-cols-3">
        {groups.map((group, groupIdx) => (
          <motion.article
            key={group.label}
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: groupIdx * 0.07, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6"
          >
            <div className="mb-5 flex items-center gap-2.5 border-b border-[var(--border)] pb-3.5 text-sm font-semibold text-[var(--text)]">
              <span className="text-[var(--accent)]">{group.icon}</span>
              <span>{group.label}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <SkillPill
                  key={`${group.label}-${item.name}`}
                  item={item}
                  isSelected={selectedSkill === item.name}
                  prefersReduced={prefersReduced}
                  onSelect={setSelectedSkill}
                />
              ))}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Live Skill Context Strip (directly underneath both mobile tabs and desktop grid) */}
      <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-4 sm:flex-row sm:items-center md:mt-5">
        <div className="text-xs sm:text-sm">
          <span className="font-mono font-semibold text-[var(--accent)]">{selectedSkill}</span>
          <span className="mx-2 text-[var(--muted)]">—</span>
          <span className="text-[var(--muted)]">
            {activeInfo?.note ?? "Production tooling across web applications and backend services."}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
          <span className="text-[var(--muted)]">USED IN:</span>
          {(activeInfo?.shippedIn ?? ["Full-Stack Systems"]).map((project) => (
            <span
              key={project}
              className="rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 py-0.5 text-[var(--text)]"
            >
              {project}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
