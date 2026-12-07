import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ENGINEER_PROFILE } from '@/data/profile';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import { MagneticWrapper } from '@/components/animations/MagneticButton';
import { PipelineVisualizer } from './PipelineVisualizer';

interface HeroSectionProps {
  onExploreSystems: () => void;
}

const HEADLINE_LINES = [
  'Building AI systems',
  'that know when to think,',
  'when to verify,',
  'and when to refuse.',
];

const DOCUMENTED_METRICS = [
  { value: '4', label: 'AI APPLICATIONS' },
  { value: '4', label: 'TEST SUITES' },
  { value: '16', label: 'AUTOMATED TESTS PASSED' },
  { value: '0', label: 'TEST FAILURES' },
];

export function HeroSection({ onExploreSystems }: HeroSectionProps) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="overview"
      className="relative scroll-mt-16 overflow-hidden border-b border-[#27272A] pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Restrained architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-30 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_40%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#111114] px-3 py-1 font-mono text-[11px] tracking-[0.12em] text-[#A1A1AA]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
              <span>AI ENGINEERING PORTFOLIO / 2026</span>
            </motion.div>

            <h1 className="font-display-hero mt-6 font-bold text-[#FAFAFA]">
              {HEADLINE_LINES.map((line, lineIdx) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    initial={reducedMotion ? false : { opacity: 0, y: '100%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{
                      duration: 0.52,
                      delay: reducedMotion ? 0 : 0.08 + lineIdx * 0.075,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={
                      lineIdx === 3
                        ? 'block text-[#A1A1AA]'
                        : lineIdx === 2
                          ? 'block text-[#FAFAFA]'
                          : 'block'
                    }
                  >
                    {lineIdx === 3 ? (
                      <>
                        and when to <span className="text-[#8B5CF6]">refuse</span>.
                      </>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-base font-medium text-[#E4E4E7] sm:text-lg"
            >
              Four production-structured AI applications. One engineering philosophy: reliability
              over guesswork.
            </motion.p>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base"
            >
              An exploration of practical AI engineering through workflow automation, human-governed
              response generation, grounded retrieval, and source-verified research synthesis.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={onExploreSystems}
                  className="group inline-flex items-center gap-2 rounded-lg border border-[#A78BFA]/40 bg-[#8B5CF6] px-5 py-3 text-sm font-semibold text-[#FAFAFA] transition-all hover:bg-[#7C3AED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                >
                  <span>Explore the Systems</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </MagneticWrapper>

              <MagneticWrapper strength={0.12}>
                <a
                  href={ENGINEER_PROFILE.links.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-lg border border-[#27272A] bg-[#18181B] px-5 py-3 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#202024] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                >
                  <span>View Source Code</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#A1A1AA] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FAFAFA]"
                    aria-hidden="true"
                  />
                </a>
              </MagneticWrapper>
            </motion.div>

            {/* Documented Metrics Strip */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 border-t border-[#27272A] pt-6"
            >
              <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]">
                Documented Pytest Execution Record (Python 3.13.9 • pytest 9.2.0)
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {DOCUMENTED_METRICS.map((metric) => (
                  <div key={metric.label} className="border-l border-[#27272A] pl-3">
                    <div className="font-display text-2xl font-bold tracking-tight text-[#FAFAFA]">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] tracking-[0.06em] text-[#A1A1AA]">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Interactive Visualization */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-6 xl:col-span-6"
          >
            <PipelineVisualizer />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
