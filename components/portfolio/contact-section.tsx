"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Github, Linkedin, Mail, Rocket, Send } from "lucide-react";
import type { PortfolioData } from "@/lib/portfolio";
import { sectionMotion } from "@/components/portfolio/constants";
import { useContactForm } from "@/hooks/use-contact-form";

type ContactSectionProps = {
  contact: PortfolioData["contact"];
};

export function ContactSection({ contact }: ContactSectionProps) {
  const { form, toast, formFeedback, isSubmitting, onFormChange, onFormSubmit } = useContactForm();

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
                  <Send size={16} /> Telegram
                </Link>
              ) : null}
              {contact.socials.instagram ? (
                <Link href={contact.socials.instagram} target="_blank" className="contact-chip">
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

            {formFeedback ? <p className={`form-feedback ${formFeedback.type}`}>{formFeedback.message}</p> : null}
          </form>
        </div>
      </motion.section>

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
    </>
  );
}
