import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Github, Menu, X } from 'lucide-react';
import { ENGINEER_PROFILE } from '@/data/profile';
import { cn } from '@/utils/cn';

interface NavLinkItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavLinkItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'systems', label: 'Systems' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'about', label: 'About' },
];

interface NavbarProps {
  activeSection?: string;
  onNavigateSection?: (sectionId: string) => void;
}

export function Navbar({ activeSection = 'overview', onNavigateSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }
    if (onNavigateSection) {
      onNavigateSection(sectionId);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={cn(
        'fixed left-0 right-0 top-0 z-40 transition-all duration-300',
        scrolled || location.pathname !== '/'
          ? 'border-b border-[#27272A] bg-[#09090B]/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1340px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('overview')}
          className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-md"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#27272A] bg-[#111114] transition-colors group-hover:border-[#8B5CF6]/60">
            <span className="font-display text-xs font-bold tracking-tight text-[#FAFAFA]">
              A<span className="text-[#8B5CF6]">S</span>
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xs font-bold tracking-[0.08em] text-[#FAFAFA] sm:text-[13px]">
              {ENGINEER_PROFILE.studioName}
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.06em] text-[#71717A] sm:inline-flex sm:items-center sm:gap-1.5">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
              {ENGINEER_PROFILE.portfolioVersion}
            </span>
          </div>
        </button>

        {/* Center Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  'relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]',
                  isActive ? 'text-[#FAFAFA]' : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'tween', duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-1 left-3.5 right-3.5 h-[1.5px] rounded-full bg-[#8B5CF6]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={ENGINEER_PROFILE.links.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] bg-[#111114] px-3.5 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3 text-[#71717A]" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => handleNavClick('systems')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B5CF6] px-4 py-1.5 text-xs font-semibold text-[#FAFAFA] transition-all hover:bg-[#7C3AED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <span>Explore Projects</span>
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#27272A] bg-[#111114] text-[#FAFAFA] lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[#27272A] bg-[#09090B]/95 backdrop-blur-md lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4 py-4">
              <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                {ENGINEER_PROFILE.portfolioVersion}
              </div>
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === '/' && activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={cn(
                      'flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-[#18181B] text-[#FAFAFA] border border-[#27272A]'
                        : 'text-[#A1A1AA] hover:bg-[#111114] hover:text-[#FAFAFA]'
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />}
                  </button>
                );
              })}
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#27272A] pt-3">
                <a
                  href={ENGINEER_PROFILE.links.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#27272A] bg-[#18181B] px-3 py-2 text-xs font-medium text-[#FAFAFA]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleNavClick('systems')}
                  className="inline-flex items-center justify-center rounded-lg bg-[#8B5CF6] px-3 py-2 text-xs font-semibold text-[#FAFAFA]"
                >
                  Explore Projects
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
