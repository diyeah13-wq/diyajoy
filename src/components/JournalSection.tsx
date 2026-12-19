import React from 'react';
import { JOURNAL_ENTRIES } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function JournalSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="journal"
      ref={ref}
      className={`reveal-element border-b border-[var(--color-hairline)] py-20 sm:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-dusty-rose)]">
              04 · Journal &amp; Milestones
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[var(--color-plum)] sm:text-4xl">
              Education, Community &amp; Craft
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-plum-soft)]">
              A personal chronicle of academic foundations, IEEE Education Society participation, open-source engagement, and ongoing software projects.
            </p>
          </div>

          {/* Right Journal Timeline */}
          <div className="lg:col-span-8">
            <div className="relative border border-[var(--color-hairline-strong)] bg-[#FFFDFB] p-6 sm:p-10">
              {/* Subtle notebook margin stripe */}
              <div
                aria-hidden="true"
                className="stripe-blush absolute top-0 bottom-0 left-0 w-2 border-r border-[var(--color-hairline)]"
              />

              <ol className="journal-ruled relative ml-3 space-y-10 border-l border-[var(--color-dusty-rose-muted)] pl-7 sm:ml-4 sm:pl-9">
                {JOURNAL_ENTRIES.map((entry, idx) => (
                  <li key={entry.id} className="relative">
                    {/* Delicate pressed-blossom diamond node */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[34px] top-1.5 flex h-3 w-3 rotate-45 items-center justify-center border border-[var(--color-dusty-rose)] bg-[var(--color-blush)] sm:-left-[42px]"
                    />

                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-plum-muted)]">
                      <span className="font-mono-tech text-[var(--color-dusty-rose)]">
                        0{idx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[var(--color-plum-soft)]">
                        {entry.label}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.category}</span>
                    </div>

                    <h3 className="font-display mt-1.5 text-2xl font-medium text-[var(--color-plum)]">
                      {entry.title}
                    </h3>

                    <p className="mt-1 text-xs font-medium tracking-wide text-[var(--color-plum-muted)]">
                      {entry.institution}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-plum-soft)]">
                      {entry.summary}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
