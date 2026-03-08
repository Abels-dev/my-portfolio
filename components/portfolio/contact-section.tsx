"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Rocket, Send, X } from "lucide-react";
import type { PortfolioData } from "@/lib/portfolio";
import { sectionMotion } from "@/components/portfolio/constants";
import { useContactForm } from "@/hooks/use-contact-form";
import Image from "next/image";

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
                <Image src="/images/317725_linkedin_social_icon.png" alt="LinkedIn" width={14}height={14} /> LinkedIn
              </Link>
              <Link href={contact.socials.github} target="_blank" className="contact-chip">
                <Image src="/images/1221585_github_logo_media_social_icon.png" alt="GitHub" width={14}height={14} /> GitHub
              </Link>
              {contact.socials.telegram ? (
                <Link href={contact.socials.telegram} target="_blank" className="contact-chip">
                  <Image src="/images/3787425_telegram_logo_messanger_social_social media_icon.png" alt="Telegram" width={14}height={14} /> Telegram
                </Link>
              ) : null}
              {contact.socials.twitter ? (
                <Link href={contact.socials.twitter} target="_blank" className="contact-chip">
                  <Image src="/images/twitter.png" alt="Twitter" width={14}height={14} /> Twitter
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
