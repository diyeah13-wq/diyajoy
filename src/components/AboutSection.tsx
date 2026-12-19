import React from 'react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function AboutSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`reveal-element border-b border-[var(--color-hairline)] py-20 sm:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-3 border-b border-[var(--color-hairline)] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-dusty-rose)]">
              01 · About Me
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[var(--color-plum)] sm:text-4xl">
              Personal Note &amp; Academic Background
            </h2>
          </div>
          <p className="font-display text-lg italic text-[var(--color-plum-muted)]">
            Sahrdaya College of Engineering &amp; Technology
          </p>
        </div>

        {/* Asymmetrical Editorial Magazine Spread */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Pull Quote + Academic Dossier */}
          <div className="lg:col-span-5">
            <blockquote className="font-display text-2xl leading-snug italic text-[var(--color-plum)] sm:text-[1.75rem]">
              &ldquo;{PORTFOLIO_CONFIG.about.pullQuote}&rdquo;
            </blockquote>

            {/* Subtle Scrapbook Academic Card with striped stationery accent edge */}
            <div className="mt-8 border border-[var(--color-hairline-strong)] bg-[#FFFDFB]">
              <div aria-hidden="true" className="stripe-blush h-2.5 w-full border-b border-[var(--color-hairline)]" />
              <dl className="divide-y divide-[var(--color-hairline)] px-5 py-2">
                {PORTFOLIO_CONFIG.about.academicProfile.map((item) => (
                  <div key={item.label} className="py-3.5">
                    <dt className="text-xs font-medium tracking-wide uppercase text-[var(--color-plum-muted)]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--color-plum)]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Narrative Bio & Focus Areas */}
          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-[1.75] text-[var(--color-plum-soft)]">
              {PORTFOLIO_CONFIG.about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'first-letter:font-display first-letter:float-left first-letter:mr-3 first-letter:text-5xl first-letter:leading-[0.85] first-letter:font-medium first-letter:text-[var(--color-plum)]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Interests presented as clean typographic index (zero pill clouds) */}
            <div className="mt-10 border-t border-[var(--color-hairline)] pt-7">
              <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-plum-muted)]">
                Areas of Interest
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-y-2.5 gap-x-6 sm:grid-cols-2">
                {PORTFOLIO_CONFIG.about.interests.map((interest, idx) => (
                  <li
                    key={interest}
                    className="flex items-baseline gap-3 text-sm font-medium text-[var(--color-plum)]"
                  >
                    <span className="font-mono-tech text-xs text-[var(--color-dusty-rose)]">
                      0{idx + 1}
                    </span>
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
