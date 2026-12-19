import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Award, BookOpen, X } from 'lucide-react';
import { PROJECTS, ProjectCaseStudy } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      ref={ref}
      className={`reveal-element border-b border-[var(--color-hairline)] bg-[#F7ECEF] py-20 sm:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Bold Section Header */}
        <div className="border-b border-[var(--color-plum)]/15 pb-7">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--color-dusty-rose)]">
            02 · Selected Projects
          </p>
          <h2 className="font-display mt-2 text-4xl font-medium tracking-tight text-[var(--color-plum)] sm:text-5xl">
            Crafted Software &amp; Research Builds
          </h2>
        </div>

        {/* High-Impact Showcase Cards */}
        <div className="mt-12 space-y-10">
          {PROJECTS.map((project) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              onOpenCaseStudy={() => setActiveProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Detailed Project Case Study Modal */}
      {activeProject && (
        <ProjectCaseStudyModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}

interface ProjectCardProps {
  project: ProjectCaseStudy;
  onOpenCaseStudy: () => void;
}

function ProjectShowcaseCard({ project, onOpenCaseStudy }: ProjectCardProps) {
  const isPlum = project.accentTheme === 'plum';
  const isRose = project.accentTheme === 'rose';

  const cardSurface = isPlum
    ? 'bg-[var(--color-plum)] text-[#FFFDFB] border-[var(--color-plum)]'
    : 'bg-[#FFFDFB] text-[var(--color-plum)] border-[var(--color-dusty-rose)]/35';

  const numberTone = isPlum
    ? 'text-[var(--color-baby-pink)]'
    : isRose
      ? 'text-[var(--color-dusty-rose)]'
      : 'text-[#B56B7E]';

  const subTextTone = isPlum ? 'text-[#F1DDE3]' : 'text-[var(--color-plum-soft)]';
  const mutedTone = isPlum ? 'text-[#DCBEC8]' : 'text-[var(--color-plum-muted)]';
  const dividerTone = isPlum ? 'border-white/15' : 'border-[var(--color-hairline)]';
  const highlightBg = isPlum
    ? 'bg-white/8 border-white/14'
    : isRose
      ? 'bg-[#FDF4F6] border-[var(--color-dusty-rose)]/25'
      : 'bg-[var(--color-ivory)] border-[var(--color-hairline)]';

  return (
    <article
      className={`group relative overflow-hidden border transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_28px_56px_-26px_rgba(56,24,38,0.28)] ${cardSurface}`}
    >
      {/* Subtle dusty-rose accent bar unifying all project cards */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[var(--color-baby-pink)] via-[var(--color-dusty-rose)] to-[var(--color-baby-pink)]/70"
      />

      <div className="grid grid-cols-1 gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:gap-10">
        {/* Left: Oversized Editorial Index + Main Copy */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
              <span className={`font-mono-tech font-medium ${numberTone}`}>
                {project.index}
              </span>
              <span aria-hidden="true" className={mutedTone}>
                ·
              </span>
              <span className={`font-medium tracking-wide uppercase ${mutedTone}`}>
                {project.domain}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <h3
                className="font-display text-4xl font-semibold tracking-tight sm:text-5xl"
              >
                {project.title}
              </h3>
              {project.recognition && (
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                    isPlum ? 'text-[var(--color-baby-pink)]' : 'text-[var(--color-plum)]'
                  }`}
                >
                  <Award className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
                  <span>{project.recognition}</span>
                </span>
              )}
            </div>

            <p className={`font-display mt-1.5 text-xl italic sm:text-2xl ${subTextTone}`}>
              {project.subtitle}
            </p>

            <p className={`mt-5 max-w-2xl text-sm leading-relaxed sm:text-base ${subTextTone}`}>
              {project.summary}
            </p>
          </div>

          <div className={`mt-7 border-t pt-5 ${dividerTone}`}>
            <p className={`text-xs font-medium tracking-wide ${mutedTone}`}>
              {project.stack.join('  ·  ')}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenCaseStudy}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isPlum
                    ? 'bg-[#FFFDFB] text-[var(--color-plum)] hover:bg-[var(--color-blush)] focus-visible:outline-white'
                    : 'bg-[var(--color-plum)] text-[#FFFDFB] hover:bg-[var(--color-plum-soft)] focus-visible:outline-[var(--color-plum)]'
                }`}
              >
                <BookOpen className="h-4 w-4" strokeWidth={1.7} />
                <span>Read Case Study</span>
              </button>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isPlum
                    ? 'border-white/30 text-[#FFFDFB] hover:border-white hover:bg-white/10 focus-visible:outline-white'
                    : 'border-[var(--color-hairline-strong)] text-[var(--color-plum)] hover:border-[var(--color-plum)] hover:bg-[var(--color-blush)]/45 focus-visible:outline-[var(--color-plum)]'
                }`}
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.7} />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Key Project Highlights Column */}
        <div className="flex flex-col justify-center gap-3.5 lg:col-span-5">
          {project.highlights.map((item) => (
            <div
              key={item.label}
              className={`border p-4 sm:p-5 ${highlightBg}`}
            >
              <p
                className={`font-display text-3xl font-semibold leading-none tabular-nums ${
                  isPlum ? 'text-[#FFFDFB]' : 'text-[var(--color-plum)]'
                }`}
              >
                {item.value}
              </p>
              <p className={`mt-1.5 text-xs font-medium tracking-wide ${mutedTone}`}>
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function ProjectCaseStudyModal({
  project,
  onClose
}: {
  project: ProjectCaseStudy;
  onClose: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-plum)]/40 p-4 backdrop-blur-[2px] sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[var(--color-hairline-strong)] bg-[var(--color-ivory)] shadow-[0_32px_70px_-24px_rgba(56,24,38,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div aria-hidden="true" className="stripe-blush h-3 w-full border-b border-[var(--color-hairline)]" />

        <div className="p-6 sm:p-10">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--color-hairline)] pb-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-dusty-rose)]">
                Case Study {project.index} · {project.domain}
              </p>
              <h3
                id="case-study-title"
                className="font-display mt-2 text-3xl font-medium text-[var(--color-plum)] sm:text-4xl"
              >
                {project.title}
              </h3>
              <p className="font-display mt-1 text-lg italic text-[var(--color-plum-soft)]">
                {project.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--color-hairline-strong)] bg-[#FFFDFB] text-[var(--color-plum)] transition-colors hover:bg-[var(--color-blush)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-plum)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-8 space-y-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="border border-[var(--color-hairline)] bg-[#FFFDFB] p-5">
                <h4 className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-plum-muted)]">
                  The Problem
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-plum-soft)]">
                  {project.caseStudy.problem}
                </p>
              </div>

              <div className="border border-[var(--color-hairline)] bg-[#FFFDFB] p-5">
                <h4 className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-plum-muted)]">
                  The Solution
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-plum-soft)]">
                  {project.caseStudy.solution}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-plum-muted)]">
                Technology &amp; Tools
              </h4>
              <p className="mt-2 text-sm font-medium text-[var(--color-plum)]">
                {project.caseStudy.technology.join('  ·  ')}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-plum-muted)]">
                Implementation Notes
              </h4>
              <ul className="mt-3 space-y-3 border-t border-[var(--color-hairline)] pt-4">
                {project.caseStudy.implementation.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-baseline gap-3 text-sm leading-relaxed text-[var(--color-plum-soft)]"
                  >
                    <span className="font-mono-tech text-xs text-[var(--color-dusty-rose)]">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-hairline)] pt-6">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-plum)] px-6 py-2.5 text-sm font-medium text-[#FFFDFB] transition-colors hover:bg-[var(--color-plum-soft)]"
            >
              <span>View Repository on GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--color-hairline-strong)] bg-[#FFFDFB] px-5 py-2.5 text-sm font-medium text-[var(--color-plum)] transition-colors hover:bg-[var(--color-blush)] cursor-pointer"
            >
              Close Case Study
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
