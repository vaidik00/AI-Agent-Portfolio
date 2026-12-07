import { useEffect, useState } from 'react';
import { CheckCircle2, Play, RotateCcw, Terminal } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { VERIFIED_TEST_SUMMARY } from '@/data/engineering';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { cn } from '@/utils/cn';

export function TestingSection() {
  const [selectedSuiteId, setSelectedSuiteId] = useState<string>(PROJECTS[0].id);
  const [replayIndex, setReplayIndex] = useState<number>(16);
  const [isReplaying, setIsReplaying] = useState<boolean>(false);
  const reducedMotion = usePrefersReducedMotion();

  const activeProject = PROJECTS.find((p) => p.id === selectedSuiteId) ?? PROJECTS[0];

  useEffect(() => {
    if (!isReplaying || reducedMotion) return;
    if (replayIndex >= activeProject.testing.cases.length) {
      setIsReplaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setReplayIndex((prev) => prev + 1);
    }, 260);
    return () => window.clearTimeout(timer);
  }, [isReplaying, replayIndex, activeProject.testing.cases.length, reducedMotion]);

  const handleReplay = () => {
    if (reducedMotion) return;
    setReplayIndex(0);
    setIsReplaying(true);
  };

  return (
    <section
      id="testing"
      className="scroll-mt-16 border-b border-[#27272A] bg-[#09090B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#8B5CF6]">
              07 / Testing & Quality Assurance
            </div>
            <h2 className="font-display-section mt-3 font-bold text-[#FAFAFA]">
              Reliability is tested, not assumed.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Verified execution results recorded in{' '}
              <code className="rounded bg-[#18181B] px-1.5 py-0.5 font-mono text-xs text-[#E4E4E7]">
                documentation/evaluation/EVALUATION_SUMMARY.md
              </code>{' '}
              under {VERIFIED_TEST_SUMMARY.environment}.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-[#22C55E]/30 bg-[#22C55E]/[0.06] px-4 py-3">
            <CheckCircle2 className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            <div>
              <div className="font-mono text-xs font-bold text-[#4ADE80]">
                {VERIFIED_TEST_SUMMARY.totalPassed} / {VERIFIED_TEST_SUMMARY.totalRun} PASSED
              </div>
              <div className="font-mono text-[10.5px] text-[#A1A1AA]">
                {VERIFIED_TEST_SUMMARY.totalFailed} failures • Documented historical run
              </div>
            </div>
          </div>
        </div>

        {/* 4 Suite Summary Tiles */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((project) => {
            const isSelected = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => {
                  setSelectedSuiteId(project.id);
                  setReplayIndex(project.testing.cases.length);
                  setIsReplaying(false);
                }}
                className={cn(
                  'rounded-xl border p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]',
                  isSelected
                    ? 'border-[#8B5CF6]/60 bg-[#18181B]'
                    : 'border-[#27272A] bg-[#111114] hover:border-[#3F3F46]'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#8B5CF6]">{project.number}</span>
                  <StatusBadge
                    label={`${project.testing.passed} / ${project.testing.total} PASSED`}
                    variant="success"
                    dot
                  />
                </div>
                <div className="mt-3 text-sm font-semibold text-[#FAFAFA]">{project.uiTitle}</div>
                <div className="mt-1 truncate font-mono text-[11px] text-[#71717A]">
                  {project.testing.file}
                </div>
              </button>
            );
          })}
        </div>

        {/* Recorded Suite Inspector */}
        <div className="mt-6 rounded-2xl border border-[#27272A] bg-[#111114] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#27272A] pb-4">
            <div className="flex items-center gap-2.5">
              <Terminal className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <span className="font-mono text-xs text-[#FAFAFA]">
                pytest {activeProject.testing.file}
              </span>
              <span className="rounded bg-[#09090B] px-2 py-0.5 font-mono text-[10px] text-[#71717A]">
                Verified execution record
              </span>
            </div>

            {!reducedMotion && (
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] bg-[#18181B] px-3 py-1.5 font-mono text-[11px] text-[#FAFAFA] transition-colors hover:border-[#8B5CF6]/50"
              >
                {isReplaying ? (
                  <>
                    <RotateCcw className="h-3 w-3 animate-spin text-[#8B5CF6]" aria-hidden="true" />
                    <span>Replaying record...</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 text-[#8B5CF6]" aria-hidden="true" />
                    <span>Replay Execution Log</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div className="mt-4 space-y-2.5">
            {activeProject.testing.cases.map((tc, idx) => {
              const shown = !isReplaying || idx < replayIndex;
              return (
                <div
                  key={tc.name}
                  className={cn(
                    'flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#27272A] bg-[#18181B] px-4 py-3 transition-opacity duration-200',
                    shown ? 'opacity-100' : 'opacity-30'
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-xs font-medium text-[#FAFAFA]">{tc.name}</div>
                    <div className="mt-0.5 text-xs text-[#A1A1AA]">{tc.verifies}</div>
                  </div>
                  <StatusBadge
                    label={shown ? tc.outcome : 'QUEUED'}
                    variant={shown ? 'success' : 'neutral'}
                    dot
                  />
                </div>
              );
            })}
          </div>

          {/* Validation Checks Strip */}
          <div className="mt-6 border-t border-[#27272A] pt-4">
            <div className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
              Documented Validation Scope
            </div>
            <div className="flex flex-wrap gap-2">
              {VERIFIED_TEST_SUMMARY.validations.map((val) => (
                <span
                  key={val}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#27272A] bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D8]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                  {val}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#71717A]">{VERIFIED_TEST_SUMMARY.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
