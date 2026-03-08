"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Github,
  Layers,
  Linkedin,
  Mail,
  Menu,
  Rocket,
  Send,
  X,
} from "lucide-react";
import { type ChangeEvent, type FormEvent, useEffect, useMemo, useState } from "react";
import type { PortfolioData } from "@/lib/portfolio";
import { ThemeToggle } from "@/components/theme-toggle";

type PortfolioClientProps = {
  data: PortfolioData;
};

type NavItem = {
  id: string;
  label: string;
};

const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

const journey = [
  { year: "2022", text: "Intern at Tech Company" },
  { year: "2021", text: "CS Student at AAU" },
  { year: "2020", text: "Started Learning Web Development" },
];

const sectionMotion = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};

export function PortfolioClient({ data }: PortfolioClientProps) {
  const [active, setActive] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [formFeedback, setFormFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 },
    );

    navItems.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  const groupedSkills = useMemo(
    () => [
      { title: "Frontend", icon: <Code2 size={18} />, items: data.skills.frontend },
      { title: "Backend", icon: <Layers size={18} />, items: data.skills.backend },
      {
        title: "Tools",
        icon: <BriefcaseBusiness size={18} />,
        items: [
          { name: "Git", icon: "" },
          { name: "Docker", icon: "" },
          { name: "Linux", icon: "" },
        ],
      },
    ],
    [data.skills.backend, data.skills.frontend],
  );

  const onFormChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const pushToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
  };

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setToast(null);
    }, 3600);

    return () => window.clearTimeout(timeoutId);
  }, [toast]);

  const onFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormFeedback(null);

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFormFeedback({ type: "error", message: "Please fill in name, email and message." });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message ?? "Unable to send your message right now.");
      }

      const successMessage = result.message ?? "Message sent successfully.";
      setFormFeedback({ type: "success", message: successMessage });
      pushToast("success", successMessage);
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setFormFeedback({ type: "error", message });
      pushToast("error", message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="portfolio-shell">
      <header className={`nav-wrap ${scrolled ? "scrolled" : ""}`}>
        <nav className="nav container">
          <a className="brand" href="#top">
            {data.personalInfo.name}
          </a>

          <div className="nav-links desktop-only">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active === item.id ? "is-active" : ""}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <ThemeToggle />
            <Link className="cv-btn desktop-only" href={`/${data.personalInfo.cv}`} target="_blank">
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
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active === item.id ? "is-active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Link className="cv-btn" href={`/${data.personalInfo.cv}`} target="_blank">
              View CV
            </Link>
          </div>
        ) : null}
      </header>

      <main id="top">
        <section className="hero container">
          <motion.div initial="hidden" animate="show" variants={sectionMotion}>
            <div className="hero-avatar">
              <Image src="/images/profile.png" alt="Profile of Abel Getachew" width={88} height={88} />
            </div>
            <h1>{data.personalInfo.name}</h1>
            <p className="hero-role">{data.personalInfo.title}</p>
            <p className="hero-tagline">I build modern web applications with clean architecture.</p>
            <a href="#projects" className="primary-btn">
              View Projects
            </a>
          </motion.div>
        </section>

        <motion.section id="about" className="section container" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={sectionMotion}>
          <h2>{data.about.title}</h2>
          <div className="content-box">
            {data.about.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </motion.section>

        <motion.section id="skills" className="section container" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={sectionMotion}>
          <h2>{data.skills.title}</h2>
          <div className="skill-grid">
            {groupedSkills.map((group) => (
              <article key={group.title} className="skill-card">
                <div className="skill-title">
                  {group.icon}
                  <h3>{group.title}</h3>
                </div>
                <div className="tag-list">
                  {group.items.map((item) => (
                    <span className="tag" key={`${group.title}-${item.name}`}>
                      {item.icon ? (
                        <Image
                          src={`/${item.icon}`}
                          alt=""
                          width={14}
                          height={14}
                          className="skill-item-icon"
                          aria-hidden
                        />
                      ) : null}
                      {item.name}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section id="projects" className="section container" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={sectionMotion}>
          <h2>My Projects</h2>
          <div className="project-grid">
            {data.projects.map((project) => (
              <motion.article
                key={project.title}
                className="project-card"
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ duration: 0.2 }}
              >
                <div className="project-image-wrap">
                  <Image
                    src={`/${project.image}`}
                    alt={`${project.title} screenshot`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <p className="project-stack">{project.techStack.join(" · ")}</p>
                  <div className="project-links">
                    <Link href={project.links.live} target="_blank" className="link-btn primary">
                      Live Preview
                    </Link>
                    <Link href={project.links.github} target="_blank" className="link-btn">
                      <Github size={14} /> Code
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section id="journey" className="section container" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={sectionMotion}>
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

        <motion.section id="contact" className="section container contact" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={sectionMotion}>
          <h2>Get In Touch</h2>
          <p>{data.contact.description}</p>
          <div className="contact-panel">
            <div className="contact-left" aria-label="Social links">
              <div className="contact-links">
                <Link href={data.contact.socials.email} className="contact-chip">
                  <Mail size={16} /> Email
                </Link>
                <Link href={data.contact.socials.linkedin} target="_blank" className="contact-chip">
                  <Linkedin size={16} /> LinkedIn
                </Link>
                <Link href={data.contact.socials.github} target="_blank" className="contact-chip">
                  <Github size={16} /> GitHub
                </Link>
                {data.contact.socials.telegram ? (
                  <Link href={data.contact.socials.telegram} target="_blank" className="contact-chip">
                    <Send size={16} /> Telegram
                  </Link>
                ) : null}
                {data.contact.socials.instagram ? (
                  <Link href={data.contact.socials.instagram} target="_blank" className="contact-chip">
                    <Rocket size={16} /> Instagram
                  </Link>
                ) : null}
              </div>
            </div>

            <form className="contact-form" onSubmit={onFormSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={onFormChange}
                autoComplete="name"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your email"
                value={form.email}
                onChange={onFormChange}
                autoComplete="email"
                required
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject (optional)"
                value={form.subject}
                onChange={onFormChange}
              />
              <textarea
                name="message"
                placeholder="Write your message"
                value={form.message}
                onChange={onFormChange}
                rows={5}
                required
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

              <button className="primary-btn contact-submit" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>

              <AnimatePresence>
                {formFeedback?.type === "success" ? (
                  <motion.div
                    className="success-badge"
                    initial={{ opacity: 0, y: 8, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6 }}
                  >
                    <CheckCircle2 size={16} /> Message delivered
                  </motion.div>
                ) : null}
              </AnimatePresence>

              {formFeedback ? (
                <p className={`form-feedback ${formFeedback.type}`}>{formFeedback.message}</p>
              ) : null}
            </form>
          </div>
        </motion.section>
      </main>

      <AnimatePresence>
        {toast ? (
          <motion.div
            className={`toast ${toast.type}`}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
          >
            {toast.message}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
