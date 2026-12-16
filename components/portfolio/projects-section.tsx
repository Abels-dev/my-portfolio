"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Lock,
  Minus,
  Plus,
  Wifi,
  WifiOff,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import type { PortfolioData } from "@/lib/portfolio";

type ProjectsSectionProps = {
  projects: PortfolioData["projects"];
};

type EnrichedProject = {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  accent: string;
  description: string;
  ownership: string;
  image?: string;
  techStack: string[];
  links?: {
    live?: string;
    github?: string;
  };
};

type PipelineStage = {
  id: number;
  title: string;
  tag: string;
  detail: string;
};

const nexusStages: PipelineStage[] = [
  {
    id: 0,
    title: "01 · Job Aggregator",
    tag: "Ingest & Dedup",
    detail: "Pulls multi-source listings and deduplicates entries by content hash.",
  },
  {
    id: 1,
    title: "02 · Smart Filter",
    tag: "Relevance Score",
    detail: "Scores skill match and constraints before invoking any LLM call.",
  },
  {
    id: 2,
    title: "03 · LLM Proposal",
    tag: "JSON Contract",
    detail: "Generates tailored proposal drafts validated against a strict JSON schema.",
  },
  {
    id: 3,
    title: "04 · MV3 Extension",
    tag: "Form Autofill",
    detail: "Chrome Manifest V3 script safely populates application fields for review.",
  },
];

function GymTrackMiniDemo({ accent }: { accent: string }) {
  const [offline, setOffline] = useState(false);
  const [sets, setSets] = useState<Array<{ id: number; label: string; synced: boolean }>>([
    { id: 1, label: "Bench Press · 75kg × 6", synced: true },
  ]);

  const handleLog = () => {
    setSets((prev) => [
      ...prev.slice(-2),
      {
        id: prev.length ? prev[prev.length - 1].id + 1 : 1,
        label: `Bench Press · ${75 + prev.length * 2.5}kg × 6`,
        synced: !offline,
      },
    ]);
  };

  const handleToggle = () => {
    setOffline((wasOffline) => {
      if (wasOffline) {
        setSets((prev) => prev.map((s) => ({ ...s, synced: true })));
      }
      return !wasOffline;
    });
  };

  return (
    <div className="flex h-52 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 font-mono text-xs sm:h-60">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5">
        <span className="text-[11px] font-semibold" style={{ color: accent }}>
          OFFLINE SYNC SIMULATOR
        </span>
        <button
          type="button"
          onClick={handleToggle}
          className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] transition-colors ${
            offline
              ? "border-amber-500/60 bg-amber-500/10 text-amber-500"
              : "border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text)]"
          }`}
        >
          {offline ? <WifiOff size={10} /> : <Wifi size={10} />}
          {offline ? "Offline (Queue)" : "Online"}
        </button>
      </div>

      <div className="my-2 space-y-1.5 overflow-hidden">
        {sets.map((set) => (
          <div
            key={set.id}
            className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-[11px]"
          >
            <span className="truncate text-[var(--text)]">{set.label}</span>
            <span
              className={`inline-flex shrink-0 items-center gap-1 text-[10px] ${
                set.synced ? "text-[var(--accent)]" : "text-amber-500"
              }`}
            >
              <CheckCircle2 size={10} />
              {set.synced ? "Synced" : "Queued"}
            </span>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={handleLog}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-[11px] font-semibold text-[#0a0b0d] transition-opacity hover:opacity-90"
        style={{ backgroundColor: accent }}
      >
        <Plus size={12} /> Log Workout Set
      </button>
    </div>
  );
}

function NexusPipelineMini({ accent }: { accent: string }) {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <div className="flex h-full min-h-48 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 font-mono text-xs">
      <div className="flex items-center justify-between gap-2">
        <span style={{ color: accent }}>PRODUCTION WORKFLOW ARCHITECTURE</span>
        <span className="text-[10px] text-[var(--muted)]">Click step</span>
      </div>

      <div className="my-3 space-y-1.5">
        {nexusStages.map((stage) => {
          const active = activeStage === stage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStage(stage.id)}
              className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-left transition-colors ${
                active
                  ? "bg-[var(--bg)] text-[var(--text)]"
                  : "border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] hover:border-[var(--border-strong)]"
              }`}
              style={active ? { borderColor: accent } : undefined}
            >
              <span className={active ? "font-semibold text-[var(--text)]" : ""}>{stage.title}</span>
              <span className="text-[10px]" style={active ? { color: accent } : undefined}>
                {stage.tag}
              </span>
            </button>
          );
        })}
      </div>

      <p className="border-t border-[var(--border)] pt-2.5 text-[11px] leading-relaxed text-[var(--muted)]">
        <span style={{ color: accent }}>&gt;</span> {nexusStages[activeStage].detail}
      </p>
    </div>
  );
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const prefersReduced = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>("gymtrack");
  const [mobileFocusedId, setMobileFocusedId] = useState<string | null>("gymtrack");
  const [gymTrackTab, setGymTrackTab] = useState<"preview" | "demo">("preview");

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 280, damping: 28, mass: 0.5 });
  const smoothY = useSpring(cursorY, { stiffness: 280, damping: 28, mass: 0.5 });

  const entries = useMemo<EnrichedProject[]>(() => {
    const gymTrack = projects.find((p) => p.title.toLowerCase().includes("gymtrack"));
    const charity = projects.find((p) => p.title.toLowerCase().includes("charity"));
    const readNest = projects.find((p) => p.title.toLowerCase().includes("readnest"));

    const list: EnrichedProject[] = [];

    if (gymTrack) {
      list.push({
        id: "gymtrack",
        index: "01",
        title: gymTrack.title,
        category: "Offline-First Fitness PWA",
        year: "2024",
        accent: "#b4c233",
        description: gymTrack.description,
        ownership: "Solo full-stack build — PWA UI, offline sync queue, NestJS API, and PostgreSQL schema.",
        image: `/${gymTrack.image}`,
        techStack: gymTrack.techStack,
        links: gymTrack.links,
      });
    }

    if (charity) {
      list.push({
        id: "charity",
        index: "02",
        title: charity.title,
        category: "RBAC & Chapa Payments",
        year: "2024",
        accent: "#e59a24",
        description: charity.description,
        ownership: "Core backend & integration — built role-based guards, Prisma/MySQL models, and Chapa payment workflows.",
        image: `/${charity.image}`,
        techStack: charity.techStack,
        links: charity.links,
      });
    }

    list.push({
      id: "nexus-ai",
      index: "03",
      title: "AI Workflow & MV3 Extension",
      category: "Production Automation · Nexus Tech",
      year: "2025",
      accent: "#38bdf8",
      description:
        "Production automation pipeline combining job aggregation, smart scoring filters, structured LLM proposal generation, and a Chrome Manifest V3 extension for automated form population.",
      ownership: "Production engineer at Nexus Technology — designed filtering pipeline, LLM prompt contracts, and MV3 runtime.",
      techStack: ["TypeScript", "Node.js", "LLM Pipelines", "Manifest V3", "REST APIs"],
    });

    if (readNest) {
      list.push({
        id: "readnest",
        index: "04",
        title: readNest.title,
        category: "Genre Book Discovery",
        year: "2024",
        accent: "#e06c55",
        description: readNest.description,
        ownership: "Team build — engineered Express REST endpoints, MongoDB schemas, and genre recommendation queries.",
        image: `/${readNest.image}`,
        techStack: readNest.techStack,
        links: readNest.links,
      });
    }

    return list;
  }, [projects]);

  const hoveredProject =
    hoveredId && hoveredId !== expandedId
      ? (entries.find((item) => item.id === hoveredId) ?? null)
      : null;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !listRef.current) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;

    const rect = listRef.current.getBoundingClientRect();
    cursorX.set(event.clientX - rect.left + 26);
    cursorY.set(event.clientY - rect.top - 96);
  };

  return (
    <section
      id="projects"
      className="mx-auto w-[min(1180px,calc(100%-2rem))] py-16 md:py-24"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-[var(--accent)]">01 // SELECTED WORK</span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl">
            Projects &amp; Production Builds
          </h2>
        </div>
        <p className="max-w-sm text-sm text-[var(--muted)]">
          <span className="hidden lg:inline">
            Hover any row to preview; click to expand architecture notes, stack, and live links.
          </span>
          <span className="lg:hidden">
            Tap any project to expand architecture notes, stack, and live links.
          </span>
        </p>
      </div>

      {/* Kinetic Index List with Cursor-Following Floating Preview */}
      <div
        ref={listRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredId(null)}
        className="relative border-t border-[var(--border)]"
      >
        {/* Floating Desktop Cursor Preview */}
        <AnimatePresence>
          {hoveredProject && !prefersReduced ? (
            <motion.div
              key="cursor-preview"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.18 }}
              style={{
                x: smoothX,
                y: smoothY,
                borderColor: hoveredProject.accent,
              }}
              className="pointer-events-none absolute top-0 left-0 z-30 hidden w-72 overflow-hidden rounded-2xl border bg-[var(--bg-elevated)] shadow-2xl lg:block"
            >
              {hoveredProject.image ? (
                <div className="relative h-40 w-full bg-[var(--bg-muted)]">
                  <Image
                    src={hoveredProject.image}
                    alt={hoveredProject.title}
                    fill
                    sizes="288px"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div className="flex h-36 flex-col justify-between bg-[var(--bg-muted)] p-4 font-mono text-[11px]">
                  <span style={{ color: hoveredProject.accent }}>NEXUS // PRODUCTION PIPELINE</span>
                  <div className="space-y-1 text-[var(--text)]">
                    <p>01. Aggregator Worker</p>
                    <p>02. Smart Scoring Engine</p>
                    <p>03. LLM Proposal Draft</p>
                    <p>04. Chrome MV3 Autofill</p>
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between px-3.5 py-2.5 font-mono text-[11px]">
                <span className="truncate font-medium text-[var(--text)]">{hoveredProject.title}</span>
                <span style={{ color: hoveredProject.accent }}>{hoveredProject.year}</span>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {entries.map((project) => {
          const isExpanded = expandedId === project.id;
          const isHovered = hoveredId === project.id;
          const isLit = isExpanded || isHovered || mobileFocusedId === project.id;

          return (
            <motion.div
              key={project.id}
              onMouseEnter={() => setHoveredId(project.id)}
              onViewportEnter={() => {
                if (typeof window !== "undefined" && window.innerWidth < 1024) {
                  setMobileFocusedId(project.id);
                }
              }}
              viewport={{ margin: "-35% 0px -35% 0px" }}
              className="border-b border-[var(--border)] transition-colors"
            >
              {/* Row Trigger */}
              <motion.button
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                transition={{ type: "spring", stiffness: 450, damping: 28 }}
                onClick={() => setExpandedId(isExpanded ? null : project.id)}
                className="group flex w-full cursor-pointer items-center justify-between gap-3 py-5 text-left md:gap-4 md:py-8"
              >
                <div className="flex min-w-0 items-center gap-3.5 sm:items-baseline sm:gap-8">
                  <span
                    className="font-mono text-xs transition-colors"
                    style={{ color: isLit ? project.accent : "var(--muted)" }}
                  >
                    {project.index}
                  </span>

                  {/* Mobile Collapsed Mini Preview */}
                  {!isExpanded ? (
                    <div
                      className="relative h-10 w-12 shrink-0 overflow-hidden rounded-lg border bg-[var(--bg-muted)] transition-colors lg:hidden"
                      style={{ borderColor: isLit ? project.accent : "var(--border)" }}
                    >
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt=""
                          fill
                          sizes="48px"
                          className="object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center font-mono text-[9px] font-semibold" style={{ color: project.accent }}>
                          AI
                        </div>
                      )}
                    </div>
                  ) : null}

                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold tracking-tight text-[var(--text)] transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-[var(--muted)] sm:hidden">
                      {project.category} · {project.year}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-4 sm:gap-8">
                  <span className="hidden font-mono text-xs text-[var(--muted)] sm:inline">
                    {project.category}
                  </span>
                  <span className="hidden font-mono text-xs text-[var(--muted)] md:inline">
                    {project.year}
                  </span>
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] transition-colors"
                    style={
                      isLit
                        ? { borderColor: project.accent, color: project.accent }
                        : undefined
                    }
                  >
                    {isExpanded ? <Minus size={15} /> : <Plus size={15} />}
                  </span>
                </div>
              </motion.button>

              {/* Smooth Expanded Case Study */}
              <AnimatePresence initial={false}>
                {isExpanded ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12">
                      <div className="space-y-4 lg:col-span-7">
                        <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                          {project.description}
                        </p>

                        <div
                          className="border-l-2 pl-3.5 text-xs leading-relaxed text-[var(--text)]"
                          style={{ borderColor: project.accent }}
                        >
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                            Ownership &amp; Role
                          </span>
                          {project.ownership}
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--muted)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          {project.links?.live ? (
                            <Link
                              href={project.links.live}
                              target="_blank"
                              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#0a0b0d] transition-opacity hover:opacity-90"
                              style={{ backgroundColor: project.accent }}
                            >
                              <ExternalLink size={13} /> Live Preview <ArrowUpRight size={13} />
                            </Link>
                          ) : null}

                          {project.links?.github ? (
                            <Link
                              href={project.links.github}
                              target="_blank"
                              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]"
                            >
                              <Github size={13} /> Source Code
                            </Link>
                          ) : null}

                          {!project.links?.live && !project.links?.github ? (
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]">
                              <Lock size={12} /> Proprietary Production System
                            </span>
                          ) : null}
                        </div>
                      </div>

                      <div className="space-y-2.5 lg:col-span-5">
                        {project.id === "gymtrack" ? (
                          <div className="flex items-center gap-1.5 font-mono text-[11px]">
                            <button
                              type="button"
                              onClick={() => setGymTrackTab("preview")}
                              className={`cursor-pointer rounded-full border px-3 py-1 transition-colors ${
                                gymTrackTab === "preview"
                                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)] font-semibold"
                                  : "border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)]"
                              }`}
                            >
                              Preview
                            </button>
                            <button
                              type="button"
                              onClick={() => setGymTrackTab("demo")}
                              className={`cursor-pointer rounded-full border px-3 py-1 transition-colors ${
                                gymTrackTab === "demo"
                                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)] font-semibold"
                                  : "border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)]"
                              }`}
                            >
                              Try Offline Sync
                            </button>
                          </div>
                        ) : null}

                        {project.id === "gymtrack" && gymTrackTab === "demo" ? (
                          <GymTrackMiniDemo accent={project.accent} />
                        ) : project.image ? (
                          <div className="relative h-52 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-muted)] sm:h-60">
                            <Image
                              src={project.image}
                              alt={`${project.title} screenshot`}
                              fill
                              sizes="(max-width: 1024px) 100vw, 460px"
                              className="object-cover object-top"
                            />
                          </div>
                        ) : (
                          <NexusPipelineMini accent={project.accent} />
                        )}
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
