"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Command, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import type { NavItem } from "@/components/portfolio/constants";
import { Magnetic } from "@/components/portfolio/motion-primitives";

type NavbarProps = {
  name: string;
  cvPath: string;
  activeSection: string;
  scrolled: boolean;
  items: NavItem[];
  onOpenCommand: () => void;
};

function useAddisTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Addis_Ababa",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setTime(`${formatted} EAT`);
      } catch {
        setTime("UTC+3");
      }
    };
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export function Navbar({
  name,
  cvPath,
  activeSection,
  scrolled,
  items,
  onOpenCommand,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const addisTime = useAddisTime();

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--bg)_84%,transparent)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-[min(1180px,calc(100%-2rem))] items-center justify-between gap-4">
        {/* Left: Brand & Live Addis Clock */}
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text)]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] transition-transform duration-300 group-hover:scale-125" />
            <span>{name}</span>
          </a>

          {addisTime ? (
            <span className="hidden items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--muted)] lg:inline-flex">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              Addis · {addisTime}
            </span>
          ) : null}
        </div>

        {/* Center: Floating Pill Nav */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/85 p-1 backdrop-blur-sm md:flex"
        >
          {items.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? "text-[var(--accent-fg)]"
                    : "text-[var(--muted)] hover:text-[var(--text)]"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-[var(--accent)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right: Utilities & Resume */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            title="Quick jump (⌘K or /)"
            className="hidden h-8 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 font-mono text-[11px] text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:inline-flex"
          >
            <Command size={12} />
            <span>K</span>
          </button>

          <ThemeToggle />

          <Magnetic strength={0.22} className="hidden md:inline-block">
            <Link
              href={cvPath}
              target="_blank"
              className="inline-flex h-8 items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Resume
            </Link>
          </Magnetic>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text)] md:hidden"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen ? (
        <div className="border-t border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-4 md:hidden">
          <div className="mx-auto flex max-w-[1180px] flex-col gap-1.5">
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm ${
                  activeSection === item.id
                    ? "border-[var(--accent)] bg-[var(--bg-muted)] font-medium text-[var(--text)]"
                    : "border-transparent text-[var(--muted)]"
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] opacity-60">{item.index}</span>
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenCommand();
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] py-2.5 font-mono text-xs text-[var(--text)]"
              >
                <Command size={13} /> Quick Jump
              </button>
              <Link
                href={cvPath}
                target="_blank"
                onClick={() => setMenuOpen(false)}
                className="flex flex-1 items-center justify-center rounded-xl bg-[var(--accent)] py-2.5 text-xs font-semibold text-[var(--accent-fg)]"
              >
                Open Resume
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
