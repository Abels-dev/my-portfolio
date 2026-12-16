"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Check, Copy, Github, Linkedin, Mail, Send, SendHorizontal } from "lucide-react";
import { useRef, useState } from "react";
import toast from "react-hot-toast";
import type { PortfolioData } from "@/lib/portfolio";
import { useContactForm } from "@/hooks/use-contact-form";
import { Magnetic } from "@/components/portfolio/motion-primitives";

type ContactSectionProps = {
  contact: PortfolioData["contact"];
};

export function ContactSection({ contact }: ContactSectionProps) {
  const { form, isSubmitting, onFormChange, onFormSubmit } = useContactForm();
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 92%", "start 50%"],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const headlineScale = useTransform(scrollYProgress, [0, 1], [0.97, 1]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 1], [0.35, 1]);

  const rawEmail = contact.socials.email.replace(/^mailto:/i, "");

  const handleCopyEmail = () => {
    void navigator.clipboard?.writeText(rawEmail);
    setCopied(true);
    toast.success("Email copied to clipboard");
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="mx-auto w-[min(1180px,calc(100%-2rem))] border-t border-[var(--border)] pt-16 pb-12 md:pt-24"
    >
      <div className="mb-10">
        <span className="font-mono text-xs text-[var(--accent)]">05 // CONTACT</span>
        <motion.h2
          style={
            prefersReduced
              ? undefined
              : { y: headlineY, scale: headlineScale, opacity: headlineOpacity }
          }
          className="mt-2 origin-left text-4xl leading-[0.98] font-semibold tracking-[-0.04em] text-[var(--text)] sm:text-6xl lg:text-7xl"
        >
          Let&apos;s build something <span className="text-[var(--accent)]">solid.</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Direct Info & Magnetic Socials */}
        <div className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:col-span-5">
          <div>
            <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {contact.description}
            </p>

            <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                Direct Email
              </span>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <a
                  href={contact.socials.email}
                  className="truncate text-sm font-medium text-[var(--text)] hover:text-[var(--accent)]"
                >
                  {rawEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 text-xs text-[var(--text)] transition-colors hover:border-[var(--accent)]"
                >
                  {copied ? <Check size={12} className="text-[var(--accent)]" /> : <Copy size={12} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            <Magnetic strength={0.2}>
              <Link
                href={contact.socials.github}
                target="_blank"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]"
              >
                <Github size={14} /> GitHub
              </Link>
            </Magnetic>

            <Magnetic strength={0.2}>
              <Link
                href={contact.socials.linkedin}
                target="_blank"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]"
              >
                <Linkedin size={14} /> LinkedIn
              </Link>
            </Magnetic>

            {contact.socials.telegram ? (
              <Magnetic strength={0.2}>
                <Link
                  href={contact.socials.telegram}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]"
                >
                  <SendHorizontal size={14} /> Telegram
                </Link>
              </Magnetic>
            ) : null}

            {contact.socials.twitter ? (
              <Magnetic strength={0.2}>
                <Link
                  href={contact.socials.twitter}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]"
                >
                  <Mail size={14} /> Twitter / X
                </Link>
              </Magnetic>
            ) : null}
          </div>
        </div>

        {/* Right: Form */}
        <form
          onSubmit={onFormSubmit}
          className="space-y-4 rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:col-span-7"
        >
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 text-xs">
            <span className="font-semibold text-[var(--text)]">Send a message</span>
            <span className="font-mono text-[11px] text-[var(--muted)]">Replies within 24h</span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={onFormChange}
              autoComplete="name"
              required
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={form.email}
              onChange={onFormChange}
              autoComplete="email"
              required
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
            />
          </div>

          <input
            type="text"
            name="subject"
            placeholder="Subject (optional)"
            value={form.subject}
            onChange={onFormChange}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
          />

          <textarea
            name="message"
            placeholder="Tell me about your team, role, or project..."
            value={form.message}
            onChange={onFormChange}
            rows={5}
            required
            className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
          />

          <input
            type="text"
            name="website"
            value={form.website}
            onChange={onFormChange}
            className="honeypot"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
          />

          <Magnetic strength={0.2}>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-xs font-semibold text-[var(--accent-fg)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={13} />
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </Magnetic>
        </form>
      </div>

      <footer className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)]">
        <span>Abel Getachew · Full-Stack Developer</span>
        <div className="flex items-center gap-4 font-mono text-[11px]">
          <span className="hidden sm:inline">Press [⌘K] or [/] for Quick Jump</span>
          <a href="#top" className="text-[var(--text)] transition-colors hover:text-[var(--accent)]">
            Back to top ↑
          </a>
        </div>
      </footer>
    </section>
  );
}
