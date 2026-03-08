"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import type { NavItem } from "@/components/portfolio/constants";

type NavbarProps = {
  name: string;
  cvPath: string;
  activeSection: string;
  scrolled: boolean;
  items: NavItem[];
};

export function Navbar({ name, cvPath, activeSection, scrolled, items }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`nav-wrap ${scrolled ? "scrolled" : ""}`}>
      <nav className="nav container">
        <a className="brand" href="#top">
          {name}
        </a>

        <div className="nav-links desktop-only">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? "is-active" : ""}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <ThemeToggle />
          <Link className="cv-btn desktop-only" href={cvPath} target="_blank">
            View CV
          </Link>
          <button
            className="menu-btn mobile-only"
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div className="mobile-menu container">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? "is-active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <Link className="cv-btn" href={cvPath} target="_blank" onClick={() => setMenuOpen(false)}>
            View CV
          </Link>
        </div>
      ) : null}
    </header>
  );
}
