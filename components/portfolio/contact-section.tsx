"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, SendHorizontal } from "lucide-react";
import type { PortfolioData } from "@/lib/portfolio";
import { sectionMotion } from "@/components/portfolio/constants";
import { useContactForm } from "@/hooks/use-contact-form";

type ContactSectionProps = {
  contact: PortfolioData["contact"];
};

export function ContactSection({ contact }: ContactSectionProps) {
  const { form, isSubmitting, onFormChange, onFormSubmit } = useContactForm();

  return (
    <>
      <motion.section
        id="contact"
        className="section container contact"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionMotion}
      >
        <h2>Get In Touch</h2>
        <p>{contact.description}</p>
        <div className="contact-panel">
          <div className="contact-left" aria-label="Social links">
            <div className="contact-links">
              <Link href={contact.socials.email} className="contact-chip">
                <Mail size={16} /> Email
              </Link>
              <Link href={contact.socials.linkedin} target="_blank" className="contact-chip">
                <Linkedin size={16} /> LinkedIn
              </Link>
              <Link href={contact.socials.github} target="_blank" className="contact-chip">
                <Github size={16} /> GitHub
              </Link>
              {contact.socials.telegram ? (
                <Link href={contact.socials.telegram} target="_blank" className="contact-chip">
                  <SendHorizontal size={16} /> Telegram
                </Link>
              ) : null}
              {contact.socials.twitter ? (
                <Link href={contact.socials.twitter} target="_blank" className="contact-chip">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  Twitter / X
                </Link>
              ) : null}
            </div>
          </div>

          <form className="contact-form" onSubmit={onFormSubmit}>
            <p className="contact-form-title">Send me a message</p>
            <div className="contact-form-row">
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
            </div>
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

          </form>
        </div>
      </motion.section>
    </>
  );
}
