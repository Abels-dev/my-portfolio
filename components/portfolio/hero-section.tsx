"use client";

import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Download, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  KineticMaskReveal,
  Magnetic,
  VelocityMarquee,
} from "@/components/portfolio/motion-primitives";

type HeroSectionProps = {
  name: string;
  title: string;
  cvPath: string;
};

const marqueeItems = [
  "OFFLINE-FIRST PWAS",
  "AI WORKFLOW PIPELINES",
  "MANIFEST V3 EXTENSIONS",
  "NEXT.JS & REACT",
  "NESTJS & POSTGRESQL",
  "CHAPA PAYMENTS & RBAC",
];

const LINE_ONE = "Crafting interfaces";
const LINE_TWO = "& the systems beneath.";
const TOTAL_STEPS = LINE_ONE.length + LINE_TWO.length + 5; // +5 ticks pause between lines

export function HeroSection({ name, title, cvPath }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [hideCursor, setHideCursor] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;

    let current = 0;
    let fadeTimer: number | undefined;
    const interval = window.setInterval(() => {
      current += 1;
      setStep(current);
      if (current >= TOTAL_STEPS) {
        window.clearInterval(interval);
        fadeTimer = window.setTimeout(() => setHideCursor(true), 1400);
      }
    }, 26);

    return () => {
      window.clearInterval(interval);
      if (fadeTimer) window.clearTimeout(fadeTimer);
    };
  }, [prefersReduced]);

  const effectiveStep = prefersReduced ? TOTAL_STEPS : step;
  const line1Count = Math.min(effectiveStep, LINE_ONE.length);
  const line2Count = Math.max(0, Math.min(effectiveStep - LINE_ONE.length - 5, LINE_TWO.length));
  const isTypingLine1 = effectiveStep < LINE_ONE.length + 5;
  const isFinished = effectiveStep >= TOTAL_STEPS;

  const line1Text = LINE_ONE.slice(0, line1Count);
  const line2Before = LINE_TWO.slice(0, Math.min(line2Count, 6)); // "& the "
  const line2Accent =
    line2Count > 6 ? LINE_TWO.slice(6, Math.min(line2Count, 13)) : ""; // "systems"
  const line2After = line2Count > 13 ? LINE_TWO.slice(13, line2Count) : ""; // " beneath."

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const lineOneX = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const lineTwoX = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  // Subtle spotlight over portrait card
  const pointerX = useMotionValue(180);
  const pointerY = useMotionValue(120);
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${pointerX}px ${pointerY}px, color-mix(in oklab, var(--accent) 18%, transparent), transparent 75%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set(e.clientX - rect.left);
    pointerY.set(e.clientY - rect.top);
  };

  return (
    <>
      <section
        id="top"
        ref={heroRef}
        className="mx-auto w-[min(1180px,calc(100%-2rem))] pt-10 pb-16 md:pt-16 md:pb-24"
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--muted)]">
            <span className="live-dot h-2 w-2 rounded-full bg-[var(--accent)]" />
            <span>{title} · Addis Ababa, Ethiopia</span>
          </div>

          <span className="font-mono text-[11px] text-[var(--muted)]">
            SCROLL &amp; HOVER TO EXPLORE
          </span>
        </div>

        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          {/* Oversized Scroll-Linked Kinetic Typography */}
          <div className="lg:col-span-8">
            <h1
              aria-label="Crafting interfaces and the systems beneath."
              className="text-[2.65rem] leading-[0.98] font-semibold tracking-[-0.04em] text-[var(--text)] sm:text-6xl lg:text-[4.85rem]"
            >
              <motion.span
                style={prefersReduced ? undefined : { x: lineOneX }}
                className="relative block"
              >
                <span aria-hidden className="invisible select-none">
                  {LINE_ONE}
                </span>
                <span aria-hidden className="absolute inset-0">
                  {line1Text}
                  {!prefersReduced && isTypingLine1 ? (
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.7, repeat: Infinity }}
                      className="ml-1 inline-block h-[0.82em] w-[3px] translate-y-[0.06em] bg-[var(--accent)] align-baseline"
                    />
                  ) : null}
                </span>
              </motion.span>

              <motion.span
                style={prefersReduced ? undefined : { x: lineTwoX }}
                className="relative block text-[var(--muted)]"
              >
                <span aria-hidden className="invisible select-none">
                  &amp; the systems beneath.
                </span>
                <span aria-hidden className="absolute inset-0">
                  {line2Before}
                  {line2Accent ? (
                    <span className="text-[var(--accent)]">{line2Accent}</span>
                  ) : null}
                  {line2After}
                  {!prefersReduced && !isTypingLine1 && !hideCursor ? (
                    <motion.span
                      animate={
                        isFinished ? { opacity: [1, 0, 1, 0] } : { opacity: 1 }
                      }
                      transition={
                        isFinished ? { duration: 1.2, times: [0, 0.33, 0.66, 1] } : undefined
                      }
                      className="ml-1 inline-block h-[0.82em] w-[3px] translate-y-[0.06em] bg-[var(--accent)] align-baseline"
                    />
                  ) : null}
                </span>
              </motion.span>
            </h1>

            <KineticMaskReveal delay={0.16}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                I&apos;m {name}, a full-stack developer based in Addis Ababa. I enjoy bridging
                thoughtful frontend design with solid backend architecture, turning complex systems
                into software that feels simple to use.
              </p>
            </KineticMaskReveal>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-fg)] transition-transform hover:scale-[1.02]"
                >
                  Explore Selected Work <ArrowDownRight size={16} />
                </a>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  href={cvPath}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]"
                >
                  <Download size={15} /> Download CV
                </a>
              </Magnetic>

              <Magnetic strength={0.18}>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-full border border-[var(--border)] px-5 py-3 text-sm text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                >
                  Get in Touch
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Interactive Spotlight Portrait Frame */}
          <motion.div
            style={prefersReduced ? undefined : { y: cardY }}
            whileTap={prefersReduced ? undefined : { scale: 0.99 }}
            onPointerMove={handlePointerMove}
            className="group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow)] lg:col-span-4"
          >
            <motion.div
              aria-hidden
              style={{ background: spotlight }}
              className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100"
            />

            <div className="relative z-10">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-muted)]">
                  <Image
                    src="/images/profile.png"
                    alt={`Portrait of ${name}`}
                    fill
                    sizes="64px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div>
                  <p className="text-lg font-semibold text-[var(--text)]">{name}</p>
                  <p className="text-xs text-[var(--muted)]">Full-Stack · Nexus Technology</p>
                  <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[var(--accent)]/15 px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent)]">
                    <Sparkles size={10} /> Open to opportunities
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5 font-mono text-xs">
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3">
                  <span className="block text-[10px] text-[var(--muted)]">PRIMARY STACK</span>
                  <span className="mt-0.5 block font-medium text-[var(--text)]">Next · NestJS</span>
                </div>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3">
                  <span className="block text-[10px] text-[var(--muted)]">FOCUS</span>
                  <span className="mt-0.5 block font-medium text-[var(--text)]">Systems &amp; AI</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <VelocityMarquee items={marqueeItems} />
    </>
  );
}
