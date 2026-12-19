import React from 'react';
import { ArrowDown } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--color-hairline)] pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Left Side: Editorial Introduction */}
        <div className="relative z-10 lg:col-span-6 xl:col-span-7">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-plum-muted)]">
            {PORTFOLIO_CONFIG.roleKicker}
          </p>

          <h1
            className="font-display mt-4 font-medium tracking-tight text-[var(--color-plum)]"
            style={{
              fontSize: 'clamp(3.25rem, 6.2vw, 5.5rem)',
              lineHeight: 0.96,
              textWrap: 'balance'
            }}
          >
            {PORTFOLIO_CONFIG.name}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-plum-soft)] sm:text-lg">
            {PORTFOLIO_CONFIG.heroLead}
          </p>

          {/* Primary Action */}
          <div className="mt-9 flex items-center">
            <a
              href="#projects"
              className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[var(--color-plum)] px-7 py-3 text-sm font-medium text-[#FFFDFB] shadow-[0_12px_24px_-12px_rgba(56,24,38,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-plum-soft)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-plum)]"
            >
              <span>View My Work</span>
              <ArrowDown className="h-4 w-4" strokeWidth={1.7} />
            </a>
          </div>
        </div>

        {/* Right Side: Fresh, Modern Arch Portrait Presentation */}
        <div className="relative mx-auto w-full max-w-[380px] lg:col-span-6 lg:max-w-[410px] lg:justify-self-end xl:col-span-5">
          {/* Soft striped blush arch offset behind the photo */}
          <div
            aria-hidden="true"
            className="stripe-blush absolute -right-4 top-6 -bottom-4 left-5 rounded-t-[999px] rounded-b-[2rem] border border-[var(--color-dusty-rose)]/25"
          />

          {/* Subtle solid pastel blush accent circle behind top-left curve */}
          <div
            aria-hidden="true"
            className="absolute -left-5 top-12 h-24 w-24 rounded-full bg-[var(--color-baby-pink)]/55"
          />

          {/* Clean, luminous arch-top photo */}
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-[var(--color-blush)] shadow-[0_28px_60px_-24px_rgba(140,76,98,0.28)] ring-4 ring-[#FFFDFB]">
            <img
              src={PORTFOLIO_CONFIG.portraitUrl}
              alt={PORTFOLIO_CONFIG.portraitAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
