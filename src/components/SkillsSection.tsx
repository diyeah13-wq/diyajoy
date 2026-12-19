import React, { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

type FilterOption = 'all' | 'languages' | 'mobile-web' | 'ai-workflow';

const FILTERS: { key: FilterOption; label: string }[] = [
  { key: 'all', label: 'All Disciplines' },
  { key: 'languages', label: 'Languages' },
  { key: 'mobile-web', label: 'Mobile & Web' },
  { key: 'ai-workflow', label: 'AI & Workflow' }
];

export function SkillsSection() {
  const [filter, setFilter] = useState<FilterOption>('all');
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  const visibleGroups =
    filter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.filterKey === filter);

  return (
    <section
      id="skills"
      ref={ref}
      className={`reveal-element border-b border-[var(--color-hairline)] bg-[var(--color-ivory-paper)]/55 py-20 sm:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Header + Interactive Filter Controls */}
        <div className="flex flex-col gap-6 border-b border-[var(--color-hairline)] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-dusty-rose)]">
              03 · Technical Skills
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[var(--color-plum)] sm:text-4xl">
              Engineering Toolkit &amp; Foundations
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical skills by discipline"
            className="flex flex-wrap items-center gap-1.5 border border-[var(--color-hairline-strong)] bg-[#FFFDFB] p-1"
          >
            {FILTERS.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.key)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--color-plum)] ${
                    active
                      ? 'bg-[var(--color-plum)] text-[#FFFDFB]'
                      : 'text-[var(--color-plum-soft)] hover:bg-[var(--color-blush)]/50 hover:text-[var(--color-plum)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Curated Editorial Skill Ledger (zero arbitrary percentage bars) */}
        <div className="mt-10 divide-y divide-[var(--color-hairline)]">
          {visibleGroups.map((group) => (
            <div
              key={group.index}
              className="grid grid-cols-1 gap-6 py-8 first:pt-2 last:pb-0 lg:grid-cols-12 lg:gap-10"
            >
              {/* Left Category Index */}
              <div className="lg:col-span-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-tech text-xs text-[var(--color-dusty-rose)]">
                    {group.index}
                  </span>
                  <h3 className="font-display text-2xl font-medium text-[var(--color-plum)]">
                    {group.category}
                  </h3>
                </div>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-[var(--color-plum-muted)]">
                  {group.description}
                </p>
              </div>

              {/* Right Skills Table */}
              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="border border-[var(--color-hairline)] bg-[#FFFDFB] p-4 transition-colors duration-200 hover:border-[var(--color-dusty-rose)]"
                    >
                      <p className="text-base font-semibold text-[var(--color-plum)]">
                        {skill.name}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-plum-soft)]">
                        {skill.context}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
