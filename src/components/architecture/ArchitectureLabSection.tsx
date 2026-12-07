import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { cn } from '@/utils/cn';
import { ArchitectureFlowCanvas } from './ArchitectureFlowCanvas';

export function ArchitectureLabSection() {
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const activeProject = PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0];

  return (
    <section
      id="architecture"
      className="scroll-mt-16 border-b border-[#27272A] bg-[#09090B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#8B5CF6]">
              05 / Architecture Visualization Lab
            </div>
            <h2 className="font-display-section mt-3 font-bold text-[#FAFAFA]">
              Inside the systems.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Interactive execution graphs derived directly from the repository modules. Switch
              systems to trace data validation, vector thresholding, HITL gates, and failure paths.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={activeProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#A78BFA]/40 bg-[#8B5CF6] px-3.5 py-2 text-xs font-semibold text-[#FAFAFA] transition-colors hover:bg-[#7C3AED]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
              <span>Launch Live App</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <Link
              to={`/systems/${activeProject.slug}`}
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#27272A] bg-[#18181B] px-4 py-2 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#8B5CF6]/50"
            >
              <span>Open Full {activeProject.uiTitle} Spec</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Project Selector */}
        <div
          role="tablist"
          aria-label="Select system architecture"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PROJECTS.map((project) => {
            const isSelected = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(project.id)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]',
                  isSelected
                    ? 'border-[#8B5CF6]/60 bg-[#8B5CF6]/12 text-[#FAFAFA]'
                    : 'border-[#27272A] bg-[#111114] text-[#A1A1AA] hover:border-[#3F3F46] hover:text-[#FAFAFA]'
                )}
              >
                <span className="font-mono text-[11px] text-[#8B5CF6]">{project.number}</span>
                <span>{project.uiTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Flow Canvas */}
        <div className="mt-6">
          <ArchitectureFlowCanvas project={activeProject} heightClass="h-[430px]" />
        </div>
      </div>
    </section>
  );
}
