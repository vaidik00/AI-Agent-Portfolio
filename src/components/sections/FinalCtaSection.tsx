import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { ENGINEER_PROFILE } from '@/data/profile';
import { MagneticWrapper } from '@/components/animations/MagneticButton';

export function FinalCtaSection() {
  return (
    <section className="bg-[#09090B] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#27272A] bg-[#111114] px-6 py-14 text-center sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#8B5CF6]">
              10 / Collaborate
            </div>
            <h2 className="font-display-section mt-3 font-bold text-[#FAFAFA]">
              Have a problem worth engineering?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              I&apos;m interested in building practical AI applications, intelligent automation
              workflows, and systems that prioritize reliability over impressive-looking demos.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <MagneticWrapper>
                <a
                  href={ENGINEER_PROFILE.links.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#A78BFA]/40 bg-[#8B5CF6] px-5 py-3 text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#7C3AED]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>Explore GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.12}>
                <a
                  href={ENGINEER_PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#27272A] bg-[#18181B] px-5 py-3 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#202024]"
                >
                  <Linkedin className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                </a>
              </MagneticWrapper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
