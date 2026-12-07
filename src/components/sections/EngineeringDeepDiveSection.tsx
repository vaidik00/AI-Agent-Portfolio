import { useState } from 'react';
import { CheckCircle2, Layers } from 'lucide-react';
import { ENGINEERING_DEEP_DIVE } from '@/data/engineering';
import { cn } from '@/utils/cn';
import { CodeBlock } from '@/components/ui/CodeBlock';

export function EngineeringDeepDiveSection() {
  const [activeId, setActiveId] = useState<string>(ENGINEERING_DEEP_DIVE[0].id);
  const current =
    ENGINEERING_DEEP_DIVE.find((item) => item.id === activeId) ?? ENGINEERING_DEEP_DIVE[0];

  return (
    <section
      id="engineering"
      className="scroll-mt-16 border-b border-[#27272A] bg-[#09090B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#8B5CF6]">
            06 / Engineering Deep Dive
          </div>
          <h2 className="font-display-section mt-3 font-bold text-[#FAFAFA]">
            Engineering decisions matter more than model calls.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Verbatim architectural patterns from the Python codebase showing how validation,
            contracts, retrieval thresholds, governance, and error handling fit together.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Selector Rail */}
          <div
            className="min-w-0 space-y-2 lg:col-span-4"
            role="tablist"
            aria-label="Engineering deep dive topics"
          >
            {ENGINEERING_DEEP_DIVE.map((topic) => {
              const isSelected = topic.id === current.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(topic.id)}
                  className={cn(
                    'flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]',
                    isSelected
                      ? 'border-[#8B5CF6]/55 bg-[#18181B]'
                      : 'border-[#27272A] bg-[#111114] hover:border-[#3F3F46]'
                  )}
                >
                  <span
                    className={cn(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold',
                      isSelected
                        ? 'border-[#8B5CF6]/50 bg-[#8B5CF6]/15 text-[#C4B5FD]'
                        : 'border-[#27272A] bg-[#09090B] text-[#71717A]'
                    )}
                  >
                    {topic.letter}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#FAFAFA]">{topic.title}</div>
                    <div className="mt-0.5 text-xs text-[#A1A1AA]">{topic.subtitle}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Detail & Verbatim Code Panel */}
          <div className="min-w-0 lg:col-span-8">
            <div className="rounded-2xl border border-[#27272A] bg-[#111114] p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] pb-4">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-[#FAFAFA]">
                    {current.letter}. {current.title}
                  </h3>
                </div>
                <span className="rounded bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]">
                  {current.filePath}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#D4D4D8]">{current.explanation}</p>

              <ul className="mt-4 space-y-2">
                {current.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-xs text-[#A1A1AA] sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {current.contrast && (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#22C55E]/25 bg-[#22C55E]/[0.04] p-4">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4ADE80]">
                      {current.contrast.leftTitle}
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-[#E4E4E7]">
                      {current.contrast.leftItems.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/[0.05] p-4">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C4B5FD]">
                      {current.contrast.rightTitle}
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-[#E4E4E7]">
                      {current.contrast.rightItems.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="mt-6">
                <CodeBlock code={current.code} filePath={current.filePath} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
