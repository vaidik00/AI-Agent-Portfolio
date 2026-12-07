import { ArrowUpRight, Github, GraduationCap, Linkedin } from 'lucide-react';
import { ENGINEER_PROFILE } from '@/data/profile';

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-[#27272A] bg-[#09090B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Identity Column */}
          <div className="lg:col-span-5">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#8B5CF6]">
              09 / Engineer Profile
            </div>
            <h2 className="font-display-section mt-3 font-bold text-[#FAFAFA]">
              {ENGINEER_PROFILE.name}
            </h2>
            <p className="mt-1.5 font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
              {ENGINEER_PROFILE.role}
            </p>

            <div className="mt-6 rounded-2xl border border-[#27272A] bg-[#111114] p-5">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-[#FAFAFA]">
                <GraduationCap className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                <span>Academic Background</span>
              </div>
              <div className="mt-3 space-y-1.5 text-sm text-[#E4E4E7]">
                <div className="font-medium">{ENGINEER_PROFILE.education.degree}</div>
                <div className="text-xs text-[#A1A1AA]">
                  {ENGINEER_PROFILE.education.institution}
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#27272A] pt-4">
                <div>
                  <div className="font-mono text-[10px] uppercase text-[#71717A]">Standing</div>
                  <div className="mt-0.5 text-sm font-semibold text-[#FAFAFA]">
                    {ENGINEER_PROFILE.education.standing}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-[#71717A]">CGPA</div>
                  <div className="mt-0.5 font-display text-lg font-bold text-[#C4B5FD]">
                    {ENGINEER_PROFILE.education.cgpa}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative & Interests */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#27272A] bg-[#111114] p-6 sm:p-8">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                Engineering Focus
              </div>
              <p className="mt-3 text-base leading-relaxed text-[#E4E4E7] sm:text-lg">
                {ENGINEER_PROFILE.positioning}
              </p>

              <div className="mt-7 border-t border-[#27272A] pt-6">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                  Technical Interests
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {ENGINEER_PROFILE.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-lg border border-[#27272A] bg-[#18181B] px-3 py-1.5 font-mono text-xs text-[#E4E4E7]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#27272A] pt-6">
                <a
                  href={ENGINEER_PROFILE.links.githubProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#27272A] bg-[#18181B] px-4 py-2.5 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#202024]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub (@Vaidik00)</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                </a>
                <a
                  href={ENGINEER_PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#27272A] bg-[#18181B] px-4 py-2.5 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#202024]"
                >
                  <Linkedin className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
