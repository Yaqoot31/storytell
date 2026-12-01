import { useEffect, useState } from 'react';
import { ArrowUp, Menu, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { STORY_CHAPTERS } from '@/data/portfolioData';
import { playStoryTone } from '@/lib/sound';

interface NavigationProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  reducedMotion: boolean;
  onToggleMotion: () => void;
}

export default function Navigation({
  soundEnabled,
  onToggleSound,
  reducedMotion,
  onToggleMotion,
}: NavigationProps) {
  const [activeChapter, setActiveChapter] = useState('intro');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      setScrollProgress(progress);
      setIsScrolled(scrollY > 40);

      const viewportMid = scrollY + window.innerHeight * 0.42;
      for (let i = STORY_CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(STORY_CHAPTERS[i].id);
        if (el && el.offsetTop <= viewportMid) {
          setActiveChapter(STORY_CHAPTERS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (id: string) => {
    playStoryTone(soundEnabled, 'click');
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToTop = () => {
    playStoryTone(soundEnabled, 'click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Clean 3-Zone Top Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-colors duration-200 ${
          isScrolled
            ? 'bg-[#0A0D16]/88 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        {/* Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] bg-[#2563EB] transition-[width] duration-75"
          style={{ width: `${scrollProgress * 100}%` }}
        />

        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('intro')}
            className="font-['Outfit'] text-xl font-bold tracking-tight text-white hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
          >
            Yaqoot
          </button>

          {/* Zone 2: 4 Single-line Nav Links */}
          <nav
            aria-label="Primary story navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300"
          >
            {STORY_CHAPTERS.slice(0, 4).map((chapter) => {
              const isActive = activeChapter === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => navigateTo(chapter.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {chapter.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#2563EB] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('contact')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Get in Touch
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 bg-white/5 text-slate-100 hover:bg-white/10 transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#0A0D16]/95 backdrop-blur-lg px-6 py-4 space-y-2">
            {STORY_CHAPTERS.map((chapter) => {
              const isActive = activeChapter === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => navigateTo(chapter.id)}
                  className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-left text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#2563EB]/20 text-white'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{chapter.label}</span>
                  <span className="font-mono-tabular text-xs text-slate-400">
                    {chapter.number}
                  </span>
                </button>
              );
            })}

            <div className="pt-3 mt-2 border-t border-white/10 flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleSound}
                className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                  soundEnabled
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-white/5 text-slate-300'
                }`}
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
                <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleMotion}
                className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                  reducedMotion
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'bg-white/5 text-slate-300'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>{reducedMotion ? 'Calm Motion' : 'Full Motion'}</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Desktop Chapter Rail */}
      <aside
        aria-label="Story chapter rail"
        className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-[80] flex-col gap-3"
      >
        {STORY_CHAPTERS.map((chapter) => {
          const isActive = activeChapter === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => navigateTo(chapter.id)}
              className="group flex items-center justify-end gap-3 py-1 text-right"
              aria-label={`Jump to ${chapter.label}`}
            >
              <span
                className={`text-xs font-medium transition-opacity duration-200 whitespace-nowrap ${
                  isActive
                    ? 'opacity-100 text-white'
                    : 'opacity-0 group-hover:opacity-100 text-slate-400'
                }`}
              >
                {chapter.number}. {chapter.label}
              </span>
              <span
                className={`block h-2 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'w-7 bg-[#2563EB]'
                    : 'w-2 bg-slate-600 group-hover:bg-slate-400'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Back to Top Button */}
      {isScrolled && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-[80] w-11 h-11 rounded-full story-surface text-slate-200 hover:text-white hover:border-blue-500/50 flex items-center justify-center transition-all duration-200"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </>
  );
}
