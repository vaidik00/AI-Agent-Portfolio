import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import * as Tabs from '@radix-ui/react-tabs';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Database,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { VERIFIED_TEST_SUMMARY } from '@/data/engineering';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { ProjectPreviewVisual } from '@/components/projects/ProjectPreviewVisual';
import { ArchitectureFlowCanvas } from '@/components/architecture/ArchitectureFlowCanvas';
import { cn } from '@/utils/cn';

const TABS = [
  { value: 'overview', label: 'OVERVIEW' },
  { value: 'architecture', label: 'ARCHITECTURE' },
  { value: 'decisions', label: 'ENGINEERING DECISIONS' },
  { value: 'testing', label: 'TESTING' },
  { value: 'stack', label: 'TECH STACK' },
] as const;

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
        <Navbar />
        <main className="mx-auto max-w-[960px] px-4 pt-32 pb-24 sm:px-6">
          <div className="rounded-2xl border border-[#27272A] bg-[#111114] p-8 text-center">
            <div className="font-mono text-xs text-[#EF4444]">404 / SYSTEM NOT FOUND</div>
            <h1 className="font-display mt-3 text-2xl font-bold text-[#FAFAFA]">
              Unknown system route
            </h1>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              The requested project case study does not exist in this portfolio suite.
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-[#FAFAFA]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Return to Overview
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Helmet>
        <title>{project.title} — AI Agent Studio | Vaidik Patel</title>
        <meta name="description" content={project.tagline} />
      </Helmet>

      <Navbar />

      <main className="mx-auto max-w-[1340px] px-4 pt-24 pb-20 sm:px-6 lg:px-8">
        {/* Breadcrumb + Project Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#27272A] pb-6">
          <button
            type="button"
            onClick={() => navigate('/', { state: { scrollTo: 'systems' } })}
            className="inline-flex items-center gap-2 rounded-lg border border-[#27272A] bg-[#111114] px-3 py-1.5 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Systems</span>
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            {PROJECTS.map((item) => (
              <Link
                key={item.id}
                to={`/systems/${item.slug}`}
                className={cn(
                  'rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors',
                  item.slug === project.slug
                    ? 'border-[#8B5CF6]/60 bg-[#8B5CF6]/15 text-[#FAFAFA]'
                    : 'border-[#27272A] bg-[#111114] text-[#A1A1AA] hover:text-[#FAFAFA]'
                )}
              >
                {item.number} {item.uiTitle}
              </Link>
            ))}
          </div>
        </div>

        {/* Hero Header */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <div className="font-mono text-xs tracking-[0.12em] text-[#8B5CF6]">
              {project.identifier}
            </div>
            <h1 className="font-display-section mt-2 font-bold text-[#FAFAFA]">{project.title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {project.tagline}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <StatusBadge
              label={`${project.testing.passed}/${project.testing.total} TESTS PASSED`}
              variant="success"
              dot
            />
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#A78BFA]/40 bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-[#FAFAFA] transition-colors hover:bg-[#7C3AED]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
              <span>Launch Live App</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] bg-[#18181B] px-4 py-2 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#202024]"
            >
              <span>View Source on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Tabs */}
        <Tabs.Root defaultValue="overview" className="mt-10">
          <Tabs.List
            aria-label="Project case study sections"
            className="flex flex-wrap gap-1.5 border-b border-[#27272A] pb-3"
          >
            {TABS.map((tab) => (
              <Tabs.Trigger
                key={tab.value}
                value={tab.value}
                className="rounded-lg border border-transparent px-3.5 py-2 font-mono text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#FAFAFA] data-[state=active]:border-[#8B5CF6]/50 data-[state=active]:bg-[#18181B] data-[state=active]:text-[#FAFAFA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                {tab.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          {/* OVERVIEW TAB */}
          <Tabs.Content value="overview" className="mt-8 space-y-8 focus:outline-none">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-6">
                <div className="rounded-xl border border-[#27272A] bg-[#111114] p-5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                    Failure Mode Addressed
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="rounded-xl border border-[#27272A] bg-[#111114] p-5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#8B5CF6]">
                    Engineering Solution
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#E4E4E7]">
                    {project.engineeringApproach}
                  </p>
                </div>

                <div className="rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/[0.06] p-5">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#C4B5FD]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>{project.criticalBoundaryTitle}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E4E4E7]">
                    {project.criticalBoundaryNote}
                  </p>
                </div>

                <div className="rounded-xl border border-[#27272A] bg-[#111114] p-5">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                    <Database className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                    <span>Sample Dataset: {project.datasetSummary.name}</span>
                  </div>
                  <div className="mt-1.5 text-xs font-medium text-[#FAFAFA]">
                    {project.datasetSummary.recordsLabel}
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-[#A1A1AA]">
                    {project.datasetSummary.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-5 lg:col-span-6">
                <ProjectPreviewVisual projectId={project.id} />

                <div className="rounded-xl border border-[#27272A] bg-[#111114] p-5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                    Verified Capabilities
                  </div>
                  <ul className="mt-3 space-y-2">
                    {project.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2 text-xs text-[#D4D4D8] sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Tabs.Content>

          {/* ARCHITECTURE TAB */}
          <Tabs.Content value="architecture" className="mt-8 space-y-6 focus:outline-none">
            <div className="rounded-xl border border-[#27272A] bg-[#111114] p-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                End-to-End Processing Stages
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {project.pipelineSummary.map((stage, i) => (
                  <div key={stage} className="flex items-center gap-2">
                    <span className="rounded-md border border-[#27272A] bg-[#18181B] px-2.5 py-1 font-mono text-xs text-[#FAFAFA]">
                      {stage}
                    </span>
                    {i < project.pipelineSummary.length - 1 && (
                      <span className="font-mono text-xs text-[#71717A]">→</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <ArchitectureFlowCanvas project={project} heightClass="h-[440px]" />
          </Tabs.Content>

          {/* ENGINEERING DECISIONS TAB */}
          <Tabs.Content value="decisions" className="mt-8 space-y-4 focus:outline-none">
            <div className="grid gap-4 md:grid-cols-3">
              {project.decisions.map((decision) => (
                <div
                  key={decision.title}
                  className="flex flex-col justify-between rounded-xl border border-[#27272A] bg-[#111114] p-5"
                >
                  <div>
                    <h3 className="font-display text-base font-bold text-[#FAFAFA]">
                      {decision.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                      {decision.rationale}
                    </p>
                  </div>
                  <div className="mt-4 rounded-lg border border-[#27272A] bg-[#09090B] p-3 font-mono text-[11px] text-[#C4B5FD]">
                    {decision.boundary}
                  </div>
                </div>
              ))}
            </div>
          </Tabs.Content>

          {/* TESTING TAB */}
          <Tabs.Content value="testing" className="mt-8 space-y-6 focus:outline-none">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#27272A] bg-[#111114] p-5">
              <div className="flex items-center gap-2.5">
                <Terminal className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                <div>
                  <div className="font-mono text-xs text-[#FAFAFA]">{project.testing.file}</div>
                  <div className="text-xs text-[#71717A]">
                    Verified historical execution • {VERIFIED_TEST_SUMMARY.environment}
                  </div>
                </div>
              </div>
              <StatusBadge
                label={`${project.testing.passed} / ${project.testing.total} PASSED`}
                variant="success"
                dot
              />
            </div>

            <div className="space-y-2.5">
              {project.testing.cases.map((tc) => (
                <div
                  key={tc.name}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#27272A] bg-[#111114] px-4 py-3.5"
                >
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#FAFAFA]">{tc.name}</div>
                    <div className="mt-0.5 text-xs text-[#A1A1AA]">{tc.verifies}</div>
                  </div>
                  <StatusBadge label={tc.outcome} variant="success" dot />
                </div>
              ))}
            </div>
          </Tabs.Content>

          {/* TECH STACK TAB */}
          <Tabs.Content value="stack" className="mt-8 space-y-6 focus:outline-none">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#27272A] bg-[#111114] px-3.5 py-2 font-mono text-xs text-[#FAFAFA]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div>
              <div className="mb-2 font-mono text-xs text-[#A1A1AA]">
                {project.codeSnippet.title}
              </div>
              <CodeBlock code={project.codeSnippet.code} filePath={project.codeSnippet.filePath} />
            </div>
          </Tabs.Content>
        </Tabs.Root>
      </main>

      <Footer />
    </div>
  );
}
