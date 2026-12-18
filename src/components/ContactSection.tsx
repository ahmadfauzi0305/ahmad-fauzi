'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { portfolioData, SocialLink } from '@/data/portfolio';
import MaskText from './MaskText';

function renderSocialIcon(type: SocialLink['type']) {
  switch (type) {
    case 'github':
      return <Github className="h-5 w-5" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="h-5 w-5" aria-hidden="true" />;
    case 'instagram':
      return <Instagram className="h-5 w-5" aria-hidden="true" />;
    default:
      return <ArrowUpRight className="h-5 w-5" aria-hidden="true" />;
  }
}

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const { contact } = portfolioData;

  const waUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappMessage
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <section id="kontak" className="relative z-10 scroll-mt-16 border-t border-bone/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <MaskText
                text={contact.heading}
                className="font-display text-2xl font-semibold leading-snug text-bone sm:text-4xl"
              />
              <p className="mt-4 text-base leading-relaxed text-sage">
                {contact.subtext}
              </p>
            </div>

            {/* Flat action columns with hairline dividers instead of nested cards */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="flex flex-col justify-between border-t border-signal/30 pt-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-signal-bright">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Email Langsung
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded border border-control-border px-3 py-1.5 text-xs font-medium text-sage transition-colors hover:border-signal hover:text-signal-bright active:bg-obsidian-800"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-signal-bright" aria-hidden="true" />
                          Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Salin
                        </>
                      )}
                    </button>
                  </div>

                  <p className="mt-4 break-all font-display text-lg font-semibold text-bone sm:text-xl">
                    {contact.email}
                  </p>

                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded bg-signal px-4 py-2.5 text-sm font-semibold text-obsidian-950 transition-colors hover:bg-signal-bright active:bg-signal"
                  >
                    Kirim Email
                  </a>
                </div>

                <div className="flex flex-col justify-between border-t border-signal/30 pt-5">
                  <span className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold text-signal-bright">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </span>

                  <div className="mt-4">
                    <p className="font-display text-lg font-semibold text-bone sm:text-xl">
                      Chat via WhatsApp
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-sage">
                      Untuk diskusi projek, silaturahmi kampus, atau kerja sama.
                    </p>
                  </div>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded border border-signal bg-signal/15 px-4 py-2.5 text-sm font-semibold text-signal-bright transition-colors hover:bg-signal hover:text-obsidian-950 active:bg-signal-bright"
                  >
                    Buka WhatsApp
                  </a>
                </div>
              </div>

              <div className="mt-10 border-t border-obsidian-700 pt-6">
                <p className="mb-3 text-xs font-medium text-sage">
                  Media Sosial
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {contact.socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-[56px] items-center justify-between rounded-lg border border-control-border/70 px-4 py-3 transition-colors hover:border-signal hover:bg-obsidian-900 active:bg-obsidian-800"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-sage transition-colors group-hover:text-signal-bright">
                          {renderSocialIcon(social.type)}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-bone">
                            {social.label}
                          </p>
                          <p className="font-mono text-xs text-sage">
                            {social.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-sage transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-bright"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
