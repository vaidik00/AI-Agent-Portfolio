import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PHILOSOPHY_PRINCIPLES } from '@/data/engineering';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function PhilosophySection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.philosophy-row',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={containerRef}
      id="philosophy"
      className="scroll-mt-16 border-b border-[#27272A] bg-[#09090B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="grid gap-6 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#8B5CF6]">
              03 / Engineering Philosophy
            </div>
            <h2 className="font-display-section mt-3 font-bold text-[#FAFAFA]">
              Beyond the LLM wrapper.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Reliable AI applications treat language models as bounded components inside a
              deterministic software architecture—never as an unverified source of truth.
            </p>
          </div>
        </div>

        {/* Alternating Asymmetric Editorial List */}
        <div className="divide-y divide-[#27272A] border-t border-b border-[#27272A]">
          {PHILOSOPHY_PRINCIPLES.map((item, index) => {
            const isEven = index % 2 === 1;
            return (
              <div
                key={item.number}
                className="philosophy-row grid gap-6 py-8 sm:py-10 lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                {/* Principle Text */}
                <div className={isEven ? 'lg:col-span-6 lg:order-2' : 'lg:col-span-6 lg:order-1'}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[#8B5CF6]">
                      {item.number}
                    </span>
                    <span className="h-[1px] w-8 bg-[#27272A]" aria-hidden="true" />
                    <span className="font-mono text-[11px] text-[#71717A]">{item.badgeText}</span>
                  </div>
                  <h3 className="font-display-sub mt-3 font-semibold text-[#FAFAFA]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                    {item.summary}
                  </p>
                </div>

                {/* Technical Annotation / Split Boundary Visual */}
                <div className={isEven ? 'lg:col-span-6 lg:order-1' : 'lg:col-span-6 lg:order-2'}>
                  <div className="rounded-xl border border-[#27272A] bg-[#111114] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] pb-3">
                      <span className="font-mono text-xs font-medium text-[#FAFAFA]">
                        {item.mechanismLabel}
                      </span>
                      <span className="rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#C4B5FD]">
                        Boundary Rule
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]">
                      {item.mechanismDetail}
                    </p>
                    <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      <div className="rounded-lg border border-[#22C55E]/25 bg-[#22C55E]/[0.04] p-3">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#4ADE80]">
                          Deterministic Layer
                        </div>
                        <div className="mt-1 text-xs text-[#E4E4E7]">{item.deterministicTask}</div>
                      </div>
                      <div className="rounded-lg border border-[#8B5CF6]/25 bg-[#8B5CF6]/[0.05] p-3">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#C4B5FD]">
                          Bounded AI Layer
                        </div>
                        <div className="mt-1 text-xs text-[#E4E4E7]">{item.probabilisticTask}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
