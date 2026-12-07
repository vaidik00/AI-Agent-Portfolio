import { Cpu, Database, LayoutDashboard, ShieldCheck } from 'lucide-react';
import { TECH_GROUPS } from '@/data/technologies';

const GROUP_ICONS = {
  'ai-llm': Cpu,
  'data-retrieval': Database,
  'viz-ui': LayoutDashboard,
  'quality-runtime': ShieldCheck,
} as const;

export function TechStackSection() {
  return (
    <section
      id="stack"
      className="scroll-mt-16 border-b border-[#27272A] bg-[#09090B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#8B5CF6]">
            08 / Technical Stack
          </div>
          <h2 className="font-display-section mt-3 font-bold text-[#FAFAFA]">
            Ecosystem & verified dependencies.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Every package listed below corresponds directly to{' '}
            <code className="rounded bg-[#18181B] px-1.5 py-0.5 font-mono text-xs text-[#E4E4E7]">
              requirements.txt
            </code>{' '}
            and{' '}
            <code className="rounded bg-[#18181B] px-1.5 py-0.5 font-mono text-xs text-[#E4E4E7]">
              shared/config.py
            </code>
            .
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {TECH_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.id as keyof typeof GROUP_ICONS] ?? Cpu;
            return (
              <div key={group.id} className="rounded-2xl border border-[#27272A] bg-[#111114] p-6">
                <div className="flex items-center gap-3 border-b border-[#27272A] pb-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#27272A] bg-[#18181B]">
                    <Icon className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#FAFAFA]">{group.label}</h3>
                    <p className="text-xs text-[#A1A1AA]">{group.description}</p>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-xl border border-[#27272A] bg-[#18181B] p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-[#FAFAFA]">{item.name}</span>
                          {item.versionSpec && (
                            <span className="rounded bg-[#09090B] px-2 py-0.5 font-mono text-[10px] text-[#C4B5FD]">
                              {item.versionSpec}
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-[11px] text-[#71717A]">{item.role}</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
