import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';

export function SystemsSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="systems"
      className="scroll-mt-16 border-b border-[#27272A] bg-[#09090B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#8B5CF6]">
            04 / Systems Showcase
          </div>
          <h2 className="font-display-section mt-3 font-bold text-[#FAFAFA]">
            Four systems. Four engineering challenges.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Each application addresses a different failure mode in conventional AI-powered
            workflows.
          </p>
        </div>

        {/* Four Editorial Project Showcases */}
        <div className="mt-14 space-y-16 lg:space-y-24">
          {PROJECTS.map((project, idx) => {
            const isFlipped = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-2xl border border-[#27272A] bg-[#111114]/70 p-5 sm:p-8 lg:p-10"
              >
                {/* Top Metadata Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#27272A] pb-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-sm font-bold text-[#8B5CF6]">
                      {project.number}
                    </span>
                    <span className="h-4 w-[1px] bg-[#27272A]" aria-hidden="true" />
                    <span className="font-mono text-xs tracking-[0.08em] text-[#A1A1AA]">
                      {project.identifier}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge
                      label={`${project.testing.passed} / ${project.testing.total} TESTS PASSED`}
                      variant="success"
                      dot
                    />
                    <span className="rounded-full border border-[#27272A] bg-[#18181B] px-2.5 py-0.5 font-mono text-[11px] text-[#A1A1AA]">
                      {project.repoDir}
                    </span>
                  </div>
                </div>

                {/* Main Split Content */}
                <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
                  {/* Narrative Column */}
                  <div
                    className={
                      isFlipped ? 'min-w-0 lg:order-2 lg:col-span-6' : 'min-w-0 lg:col-span-6'
                    }
                  >
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#E4E4E7] sm:text-base">
                      {project.tagline}
                    </p>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-xl border border-[#27272A] bg-[#09090B] p-4">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                          Problem Statement
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                          {project.problemStatement}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#27272A] bg-[#09090B] p-4">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#8B5CF6]">
                          Engineering Approach
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#D4D4D8]">
                          {project.engineeringApproach}
                        </p>
                      </div>
                    </div>

                    {/* Critical Boundary Highlight */}
                    <div className="mt-4 rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/[0.06] p-4">
                      <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#C4B5FD]">
                        <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{project.criticalBoundaryTitle}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#E4E4E7]">
                        {project.criticalBoundaryNote}
                      </p>
                    </div>

                    {/* Capabilities */}
                    <div className="mt-5">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                        Implemented Capabilities
                      </div>
                      <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                        {project.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2 text-xs text-[#D4D4D8]">
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22C55E]"
                              aria-hidden="true"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Stack & Actions */}
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#27272A] bg-[#18181B] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        to={`/systems/${project.slug}`}
                        className="group inline-flex items-center gap-2 rounded-lg bg-[#FAFAFA] px-4 py-2.5 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                      >
                        <span>Inspect Case Study</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#A78BFA]/40 bg-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-[#FAFAFA] transition-colors hover:bg-[#7C3AED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                        <span>Launch Live App</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] bg-[#18181B] px-4 py-2.5 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#202024] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                      >
                        <span>View Module on GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Interactive Preview + Pipeline Strip Column */}
                  <div
                    className={
                      isFlipped ? 'lg:col-span-6 lg:order-1 space-y-4' : 'lg:col-span-6 space-y-4'
                    }
                  >
                    {/* Pipeline Flow Strip */}
                    <div className="rounded-xl border border-[#27272A] bg-[#09090B] p-3.5">
                      <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                        Execution Flow
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {project.pipelineSummary.map((step, stepIdx) => (
                          <div key={step} className="flex items-center gap-1.5">
                            <span className="rounded-md border border-[#27272A] bg-[#18181B] px-2 py-1 font-mono text-[10.5px] text-[#E4E4E7]">
                              {step}
                            </span>
                            {stepIdx < project.pipelineSummary.length - 1 && (
                              <span className="font-mono text-xs text-[#71717A]" aria-hidden="true">
                                →
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Domain Preview */}
                    <ProjectPreviewVisual projectId={project.id} />

                    {/* Sample Dataset Info */}
                    <div className="rounded-xl border border-[#27272A] bg-[#09090B] p-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-[#C4B5FD]">
                          {project.datasetSummary.name}
                        </span>
                        <span className="font-mono text-[10px] text-[#71717A]">
                          {project.datasetSummary.recordsLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
