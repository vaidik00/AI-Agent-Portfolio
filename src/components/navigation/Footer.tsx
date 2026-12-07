import { Link } from 'react-router-dom';
import { PROJECTS } from '@/data/projects';
import { ENGINEER_PROFILE } from '@/data/profile';

export function Footer() {
  return (
    <footer className="border-t border-[#27272A] bg-[#09090B] py-10">
      <div className="mx-auto flex max-w-[1340px] flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <div className="font-display text-sm font-bold tracking-[0.08em] text-[#FAFAFA]">
            {ENGINEER_PROFILE.studioName} — Portfolio Suite v2.0
          </div>
          <p className="mt-1 font-mono text-[11px] text-[#71717A]">
            Built by {ENGINEER_PROFILE.name} • Grounded in{' '}
            <a
              href={ENGINEER_PROFILE.links.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A1A1AA] underline decoration-[#27272A] underline-offset-4 hover:text-[#FAFAFA]"
            >
              Vaidik00/AI-Agent-Internship-Portfolio
            </a>
          </p>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {PROJECTS.map((project) => (
            <Link
              key={project.id}
              to={`/systems/${project.slug}`}
              className="font-mono text-xs text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
            >
              {project.number} {project.uiTitle}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
