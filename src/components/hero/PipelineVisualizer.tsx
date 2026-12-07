import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Database,
  FileCheck2,
  PauseCircle,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

type ExecutionStateKey = 'validated' | 'needs_review' | 'verified' | 'refused';

interface PipelineStage {
  id: string;
  label: string;
  module: string;
  detail: string;
  status: 'pass' | 'hold' | 'refuse' | 'active';
}

interface ExecutionScenario {
  key: ExecutionStateKey;
  label: string;
  system: string;
  badgeVariant: 'success' | 'warning' | 'accent' | 'error';
  summary: string;
  payloadPreview: string;
  stages: PipelineStage[];
}

const SCENARIOS: Record<ExecutionStateKey, ExecutionScenario> = {
  validated: {
    key: 'validated',
    label: 'Validated',
    system: '01 / Workflow Automation',
    badgeVariant: 'success',
    summary:
      'Pandas validates 35 rows and isolates 16 exceptions before Gemini drafts AttendanceStatusReport.',
    payloadPreview: 'ProcessingResult(total=35, valid=19, exceptions=16) -> AttendanceStatusReport',
    stages: [
      {
        id: 'input',
        label: 'INPUT',
        module: 'employee_attendance.csv',
        detail: '35 rows, 4 required columns verified',
        status: 'pass',
      },
      {
        id: 'validation',
        label: 'VALIDATION',
        module: 'processor.py',
        detail: 'EMP002 dup, EMP014=105%, EMP029="abc"',
        status: 'pass',
      },
      {
        id: 'reasoning',
        label: 'RETRIEVAL / REASONING',
        module: 'ai_analyser.py',
        detail: 'Top 25 exception rows only; math disabled',
        status: 'active',
      },
      {
        id: 'verification',
        label: 'VERIFICATION',
        module: 'Pydantic BaseModel',
        detail: 'Schema validated against AttendanceStatusReport',
        status: 'pass',
      },
      {
        id: 'output',
        label: 'STRUCTURED OUTPUT',
        module: '.xlsx / .csv',
        detail: '2-sheet workbook + management status note',
        status: 'pass',
      },
    ],
  },
  needs_review: {
    key: 'needs_review',
    label: 'Needs review',
    system: '02 / Review Intelligence',
    badgeVariant: 'warning',
    summary:
      'Drafted response is held at Pending until an operator edits, approves, or rejects it.',
    payloadPreview: 'DraftResponse(review_id="REV005", status="Pending", auto_publish=False)',
    stages: [
      {
        id: 'input',
        label: 'INPUT',
        module: 'hotel_reviews.csv',
        detail: '100 reviews loaded & cleaned',
        status: 'pass',
      },
      {
        id: 'validation',
        label: 'VALIDATION',
        module: 'review_processor.py',
        detail: 'Whitespace rows & duplicate IDs stripped',
        status: 'pass',
      },
      {
        id: 'reasoning',
        label: 'RETRIEVAL / REASONING',
        module: 'sentiment_analyser.py',
        detail: 'Sentiment=Negative, Theme="Delivery Speed"',
        status: 'active',
      },
      {
        id: 'verification',
        label: 'VERIFICATION',
        module: 'HITL Approval Gate',
        detail: 'Mandatory human sign-off required',
        status: 'hold',
      },
      {
        id: 'output',
        label: 'STRUCTURED OUTPUT',
        module: 'Approval Status: Pending',
        detail: 'Held from CRM export until Approved',
        status: 'hold',
      },
    ],
  },
  verified: {
    key: 'verified',
    label: 'Verified',
    system: '04 / Research Intelligence',
    badgeVariant: 'accent',
    summary:
      'Extracted statistic "42%" matches source URL and verbatim excerpt before PDF synthesis.',
    payloadPreview: 'ClaimVerification(figure="42%", excerpt_match=True, status="Verified")',
    stages: [
      {
        id: 'input',
        label: 'INPUT',
        module: 'ev_india_sources.json',
        detail: '3 accessible industry sources loaded',
        status: 'pass',
      },
      {
        id: 'validation',
        label: 'VALIDATION',
        module: 'source_collector.py',
        detail: 'URL accessibility & non-empty text confirmed',
        status: 'pass',
      },
      {
        id: 'reasoning',
        label: 'RETRIEVAL / REASONING',
        module: 'research_engine.py',
        detail: 'Extracted candidate claim: "42% YoY growth"',
        status: 'active',
      },
      {
        id: 'verification',
        label: 'VERIFICATION',
        module: 'fact_checker.py',
        detail: 'URL + verbatim excerpt matched NITI Aayog text',
        status: 'pass',
      },
      {
        id: 'output',
        label: 'STRUCTURED OUTPUT',
        module: 'report_generator.py',
        detail: 'Verified-only ResearchBrief -> ReportLab PDF',
        status: 'pass',
      },
    ],
  },
  refused: {
    key: 'refused',
    label: 'Refused',
    system: '03 / Campus Knowledge Assistant',
    badgeVariant: 'error',
    summary:
      'Cosine distance exceeds 0.55 threshold; Gemini generation is skipped and refusal fires.',
    payloadPreview: 'RAGResponse(relevant_hits=[], llm_called=False, refused=True)',
    stages: [
      {
        id: 'input',
        label: 'INPUT',
        module: 'Query: Hostel curfew?',
        detail: 'campus_handbook.pdf indexed (3 pages)',
        status: 'pass',
      },
      {
        id: 'validation',
        label: 'VALIDATION',
        module: 'document_processor.py',
        detail: '600-char chunks with page metadata ready',
        status: 'pass',
      },
      {
        id: 'reasoning',
        label: 'RETRIEVAL / REASONING',
        module: 'vector_store.py',
        detail: 'ChromaDB best hit cosine distance = 0.78',
        status: 'active',
      },
      {
        id: 'verification',
        label: 'VERIFICATION',
        module: 'max_cosine_distance <= 0.55',
        detail: '0 relevant hits survived threshold gate',
        status: 'refuse',
      },
      {
        id: 'output',
        label: 'STRUCTURED OUTPUT',
        module: 'REFUSAL_MESSAGE',
        detail: '"I don\'t know based on the available documents."',
        status: 'refuse',
      },
    ],
  },
};

const STATE_ORDER: ExecutionStateKey[] = ['validated', 'needs_review', 'verified', 'refused'];

const badgeStyles: Record<ExecutionScenario['badgeVariant'], string> = {
  success: 'border-[#22C55E]/35 bg-[#22C55E]/12 text-[#4ADE80]',
  warning: 'border-[#F59E0B]/35 bg-[#F59E0B]/12 text-[#FBBF24]',
  accent: 'border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]',
  error: 'border-[#EF4444]/35 bg-[#EF4444]/12 text-[#F87171]',
};

function StageIcon({ status, index }: { status: PipelineStage['status']; index: number }) {
  if (status === 'refuse')
    return <ShieldAlert className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />;
  if (status === 'hold')
    return <PauseCircle className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />;
  if (index === 2) return <Sparkles className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />;
  if (index === 3) return <ShieldCheck className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />;
  if (index === 4) return <FileCheck2 className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />;
  if (index === 0) return <Database className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />;
  return <CheckCircle2 className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />;
}

export function PipelineVisualizer() {
  const [selectedState, setSelectedState] = useState<ExecutionStateKey>('validated');
  const [activeStep, setActiveStep] = useState<number>(4);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setActiveStep(4);
      return;
    }
    setActiveStep(0);
    const timers: number[] = [];
    for (let i = 1; i <= 4; i++) {
      timers.push(
        window.setTimeout(() => {
          setActiveStep(i);
        }, i * 160)
      );
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [selectedState, reducedMotion]);

  const scenario = SCENARIOS[selectedState];

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-[#27272A] bg-[#111114] p-4 shadow-panel sm:p-5"
      aria-label="Interactive AI execution pipeline visualization"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] pb-3.5">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
            Execution Trace Inspector
          </div>
          <div className="mt-0.5 text-xs font-medium text-[#FAFAFA]">{scenario.system}</div>
        </div>
        <div
          role="tablist"
          aria-label="Pipeline execution states"
          className="flex flex-wrap items-center gap-1.5"
        >
          {STATE_ORDER.map((key) => {
            const item = SCENARIOS[key];
            const isSelected = key === selectedState;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedState(key)}
                className={cn(
                  'rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]',
                  isSelected
                    ? badgeStyles[item.badgeVariant]
                    : 'border-[#27272A] bg-[#18181B] text-[#A1A1AA] hover:border-[#3F3F46] hover:text-[#FAFAFA]'
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pipeline Nodes */}
      <div className="relative mt-4 space-y-2.5">
        {scenario.stages.map((stage, idx) => {
          const isReached = idx <= activeStep;
          const borderAccent =
            stage.status === 'refuse'
              ? 'border-[#EF4444]/40 bg-[#EF4444]/[0.06]'
              : stage.status === 'hold'
                ? 'border-[#F59E0B]/35 bg-[#F59E0B]/[0.05]'
                : stage.status === 'active'
                  ? 'border-[#8B5CF6]/45 bg-[#8B5CF6]/[0.06]'
                  : 'border-[#27272A] bg-[#18181B]';

          return (
            <div key={stage.id} className="relative">
              <motion.div
                initial={reducedMotion ? false : { opacity: 0.45, x: -6 }}
                animate={{
                  opacity: isReached ? 1 : 0.4,
                  x: isReached ? 0 : -4,
                }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  'flex items-start justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-colors',
                  isReached ? borderAccent : 'border-[#27272A]/60 bg-[#141417]'
                )}
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#27272A] bg-[#09090B]">
                    <StageIcon status={stage.status} index={idx} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-[#FAFAFA]">
                        {stage.label}
                      </span>
                      <span className="rounded bg-[#09090B] px-1.5 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
                        {stage.module}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#A1A1AA]">{stage.detail}</p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[10px] text-[#71717A]">0{idx + 1}</span>
              </motion.div>

              {idx < scenario.stages.length - 1 && (
                <div className="ml-[26px] flex h-2.5 items-center" aria-hidden="true">
                  <div
                    className={cn(
                      'h-full w-[1.5px] transition-colors duration-300',
                      idx < activeStep
                        ? stage.status === 'refuse'
                          ? 'bg-[#EF4444]/60'
                          : 'bg-[#8B5CF6]/70'
                        : 'bg-[#27272A]'
                    )}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Trace Output */}
      <div className="mt-4 rounded-xl border border-[#27272A] bg-[#09090B] p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
            Execution Outcome
          </span>
          <span
            className={cn(
              'rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium',
              badgeStyles[scenario.badgeVariant]
            )}
          >
            {scenario.label}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-[#D4D4D8]">{scenario.summary}</p>
        <div className="mt-2 overflow-x-auto rounded border border-[#27272A]/80 bg-[#111114] px-2.5 py-1.5 font-mono text-[11px] text-[#C4B5FD]">
          {scenario.payloadPreview}
        </div>
      </div>
    </div>
  );
}
