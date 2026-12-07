import { lazy, Suspense, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useLenisGsap } from '@/hooks/useLenisGsap';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { HeroSection } from '@/components/hero/HeroSection';
import { PhilosophySection } from '@/components/sections/PhilosophySection';
import { SystemsSection } from '@/components/projects/SystemsSection';
import { TechStackSection } from '@/components/sections/TechStackSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import { ScrollProgressBar } from '@/components/animations/ScrollProgressBar';

const ArchitectureLabSection = lazy(() =>
  import('@/components/architecture/ArchitectureLabSection').then((m) => ({
    default: m.ArchitectureLabSection,
  }))
);
const EngineeringDeepDiveSection = lazy(() =>
  import('@/components/sections/EngineeringDeepDiveSection').then((m) => ({
    default: m.EngineeringDeepDiveSection,
  }))
);
const TestingSection = lazy(() =>
  import('@/components/sections/TestingSection').then((m) => ({
    default: m.TestingSection,
  }))
);

function SectionSkeleton({ label }: { label: string }) {
  return (
    <div className="border-b border-[#27272A] bg-[#09090B] py-20">
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div className="h-64 animate-pulse rounded-2xl border border-[#27272A] bg-[#111114] p-6">
          <div className="font-mono text-xs text-[#71717A]">Loading {label}...</div>
        </div>
      </div>
    </div>
  );
}

export function HomePage() {
  const location = useLocation();
  const sectionIds = useMemo(
    () => [
      'overview',
      'philosophy',
      'systems',
      'architecture',
      'engineering',
      'testing',
      'stack',
      'about',
    ],
    []
  );
  const rawActive = useActiveSection(sectionIds);
  const { scrollToTarget } = useLenisGsap(true);

  // Map sub-sections back to the 5 top-level nav items
  const navActive = useMemo(() => {
    if (rawActive === 'philosophy') return 'overview';
    if (rawActive === 'testing' || rawActive === 'stack') return 'engineering';
    return rawActive;
  }, [rawActive]);

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) {
      const target = state.scrollTo;
      window.setTimeout(() => scrollToTarget(target), 80);
    }
  }, [location.state, scrollToTarget]);

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Helmet>
        <title>AI Agent Studio — Portfolio Suite v2.0 | Vaidik Patel</title>
        <meta
          name="description"
          content="Four production-structured AI applications by Vaidik Patel demonstrating deterministic validation, Pydantic output contracts, ChromaDB RAG with refusal gating, and HITL governance."
        />
      </Helmet>

      <ScrollProgressBar />
      <Navbar activeSection={navActive} onNavigateSection={scrollToTarget} />

      <main id="main-content">
        <HeroSection onExploreSystems={() => scrollToTarget('systems')} />
        <PhilosophySection />
        <SystemsSection />
        <Suspense fallback={<SectionSkeleton label="Architecture Lab" />}>
          <ArchitectureLabSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton label="Engineering Deep Dive" />}>
          <EngineeringDeepDiveSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton label="Testing & QA" />}>
          <TestingSection />
        </Suspense>
        <TechStackSection />
        <AboutSection />
        <FinalCtaSection />
      </main>

      <Footer />
    </div>
  );
}
