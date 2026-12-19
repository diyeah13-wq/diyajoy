import { createFileRoute } from "@tanstack/react-router";
import { CherryBlossomPetals } from "@/components/CherryBlossomPetals";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { JournalSection } from "@/components/JournalSection";
import { ContactSection } from "@/components/ContactSection";
import { PORTFOLIO_CONFIG } from "@/data/portfolioData";

const TITLE = "Diya Joy | Portfolio";
const DESCRIPTION =
  "Explore the portfolio of Diya Joy, a Computer Science Engineering student building thoughtful mobile applications, machine learning projects, and digital products.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/og-image.svg" },
      { property: "og:image:alt", content: "Diya Joy | Portfolio" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: "/og-image.svg" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="paper-grain relative min-h-screen bg-[var(--color-ivory)] text-[var(--color-plum)]">
      {/* Subtle drifting cherry blossom petals strictly on outer right margin */}
      <CherryBlossomPetals />

      {/* Top Navigation */}
      <Navbar />

      {/* Editorial Content Flow */}
      <main className="relative z-20">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <JournalSection />
        <ContactSection />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="relative z-20 border-t border-[var(--color-hairline)] bg-[var(--color-ivory-paper)]/65 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-[var(--color-plum-muted)] sm:flex-row lg:px-10">
          <p className="font-display text-base italic text-[var(--color-plum-soft)]">
            {PORTFOLIO_CONFIG.name} · Computer Science &amp; Engineering
          </p>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
              className="transition-colors hover:text-[var(--color-plum)]"
            >
              Email
            </a>
            <a
              href={PORTFOLIO_CONFIG.contact.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--color-plum)]"
            >
              CV
            </a>
            <a
              href={PORTFOLIO_CONFIG.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--color-plum)]"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_CONFIG.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--color-plum)]"
            >
              LinkedIn
            </a>
            <a
              href="#top"
              className="transition-colors hover:text-[var(--color-plum)]"
            >
              Back to Top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
