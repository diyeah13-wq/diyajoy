import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, FileText, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';
import { CherryBlossomSprig } from './BotanicalGraphics';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`reveal-element py-20 sm:py-28 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        {/* Stationery Card with subtle pink-and-white striped airmail edge */}
        <div className="stripe-stationery-edge p-2.5 sm:p-3.5 shadow-[0_24px_60px_-30px_rgba(56,24,38,0.22)]">
          <div className="relative border border-[var(--color-hairline-strong)] bg-[#FFFDFB] p-7 sm:p-12 lg:p-14">
            <CherryBlossomSprig className="pointer-events-none ml-auto hidden h-16 w-40 opacity-90 sm:block" />

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: Handwritten Letter Greeting */}
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-dusty-rose)]">
                  05 · Correspondence
                </p>

                <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-[var(--color-plum)] sm:text-4xl">
                  Let&apos;s connect &amp; build something thoughtful.
                </h2>

                <p className="font-display mt-5 text-xl italic leading-relaxed text-[var(--color-plum-soft)]">
                  Dear Visitor,
                </p>
                <p className="mt-2 max-w-lg text-base leading-relaxed text-[var(--color-plum-soft)]">
                  Whether you would like to discuss software engineering, mobile app development, machine learning collaborations, or open-source work, I would be delighted to hear from you.
                </p>

                <p className="font-display mt-6 text-xl italic text-[var(--color-plum)]">
                  Warmly,
                  <br />
                  Diya Joy
                </p>
              </div>

              {/* Right: Direct Links including Gmail, CV, GitHub, LinkedIn */}
              <div className="flex flex-col justify-center border-t border-[var(--color-hairline)] pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <div className="space-y-6">
                  {/* Email */}
                  <div>
                    <p className="text-xs font-medium tracking-wide uppercase text-[var(--color-plum-muted)]">
                      Gmail
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
                      <a
                        href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-plum)] underline decoration-[var(--color-dusty-rose)] underline-offset-4 hover:text-[var(--color-plum-soft)]"
                      >
                        <Mail className="h-3.5 w-3.5 text-[var(--color-dusty-rose)]" />
                        <span>{PORTFOLIO_CONFIG.contact.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex min-h-[34px] items-center gap-1 border border-[var(--color-hairline-strong)] px-2.5 py-1 text-xs font-medium text-[var(--color-plum-soft)] transition-colors hover:bg-[var(--color-blush)]/40 cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3 w-3 text-[var(--color-plum)]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* CV (attached PDF) */}
                  <div>
                    <p className="text-xs font-medium tracking-wide uppercase text-[var(--color-plum-muted)]">
                      CV
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
                      <a
                        href={PORTFOLIO_CONFIG.contact.cvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-plum)] underline decoration-[var(--color-dusty-rose)] underline-offset-4 hover:text-[var(--color-plum-soft)]"
                      >
                        <FileText className="h-3.5 w-3.5 text-[var(--color-dusty-rose)]" />
                        <span>{PORTFOLIO_CONFIG.contact.cvLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-dusty-rose)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                      <a
                        href={PORTFOLIO_CONFIG.contact.cvUrl}
                        download={PORTFOLIO_CONFIG.contact.cvLabel}
                        className="inline-flex min-h-[34px] items-center gap-1 border border-[var(--color-hairline-strong)] px-2.5 py-1 text-xs font-medium text-[var(--color-plum-soft)] transition-colors hover:bg-[var(--color-blush)]/40"
                      >
                        <Download className="h-3 w-3" />
                        <span>Download</span>
                      </a>
                    </div>
                  </div>

                  {/* GitHub */}
                  <div>
                    <p className="text-xs font-medium tracking-wide uppercase text-[var(--color-plum-muted)]">
                      GitHub
                    </p>
                    <a
                      href={PORTFOLIO_CONFIG.contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-plum)] transition-colors hover:text-[var(--color-dusty-rose)]"
                    >
                      <span>github.com/{PORTFOLIO_CONFIG.contact.githubHandle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>

                  {/* LinkedIn */}
                  <div>
                    <p className="text-xs font-medium tracking-wide uppercase text-[var(--color-plum-muted)]">
                      LinkedIn
                    </p>
                    <a
                      href={PORTFOLIO_CONFIG.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-plum)] transition-colors hover:text-[var(--color-dusty-rose)]"
                    >
                      <span>{PORTFOLIO_CONFIG.contact.linkedinLabel} · LinkedIn Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
