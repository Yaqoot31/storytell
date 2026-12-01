import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Compass, Layers } from 'lucide-react';
import AnimatedCharacter from '@/components/characters/AnimatedCharacter';
import { playStoryTone } from '@/lib/sound';
import type { CharacterId } from '@/types/story';

gsap.registerPlugin(ScrollTrigger);

interface JourneySceneProps {
  reducedMotion: boolean;
  soundEnabled: boolean;
}

const MILESTONES = [
  {
    index: '01',
    title: 'About Me',
    icon: Compass,
    summary:
      "I'm Yaqoot — a project manager who turns ambiguous product ideas and operational complexity into clear, predictable delivery plans.",
    meta: 'Product Strategy · Stakeholder Alignment · Calm Execution',
  },
  {
    index: '02',
    title: 'Experience',
    icon: Briefcase,
    summary:
      '5+ years shipping web and mobile products with global engineering, design, and QA teams across fintech and enterprise analytics.',
    meta: 'Distributed Teams · Two-Week Sprints · End-to-End Launches',
  },
  {
    index: '03',
    title: 'Core Capabilities',
    icon: Layers,
    summary:
      'Connecting architectural planning with day-to-day execution so teams always know what matters most next.',
    meta: 'Agile · Scrum · Roadmaps · Risk Management · Stakeholder Sync',
  },
];

const PLAZA_DIALOGUES: Record<CharacterId, { speaker: string; line: string }> = {
  yaqoot: {
    speaker: 'Yaqoot',
    line: 'Morning team—our milestone check-ins are green and ready for today’s sprint review.',
  },
  maya: {
    speaker: 'Maya · Lead Engineer',
    line: 'All cross-platform API builds passed staging verification ahead of schedule.',
  },
  tariq: {
    speaker: 'Tariq · Product Designer',
    line: 'Interactive flows and accessibility specs are synced in Figma for the next sprint.',
  },
};

export default function JourneyScene({
  reducedMotion,
  soundEnabled,
}: JourneySceneProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const walkerTrackRef = useRef<HTMLDivElement>(null);
  const skylineRef = useRef<SVGSVGElement>(null);

  const [isMoving, setIsMoving] = useState(false);
  const [paceMode, setPaceMode] = useState<'walk' | 'run'>('walk');
  const [activeSpeaker, setActiveSpeaker] = useState<CharacterId>('yaqoot');
  const movingRef = useRef(false);

  // Scroll-controlled promenade walk and skyline parallax
  useEffect(() => {
    const section = sectionRef.current;
    const walker = walkerTrackRef.current;
    const skyline = skylineRef.current;
    if (!section || !walker || reducedMotion) return;

    let idleTimer: number | undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        walker,
        { xPercent: 0 },
        {
          xPercent: 45,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'bottom 30%',
            scrub: 0.7,
            onUpdate: (self) => {
              if (self.isActive) {
                if (!movingRef.current) {
                  movingRef.current = true;
                  setIsMoving(true);
                }
                if (idleTimer) window.clearTimeout(idleTimer);
                idleTimer = window.setTimeout(() => {
                  movingRef.current = false;
                  setIsMoving(false);
                }, 360);
              }
            },
          },
        }
      );

      if (skyline) {
        gsap.fromTo(
          skyline,
          { xPercent: 0 },
          {
            xPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, section);

    return () => {
      if (idleTimer) window.clearTimeout(idleTimer);
      ctx.revert();
    };
  }, [reducedMotion]);

  const handleSelectSpeaker = (id: CharacterId) => {
    playStoryTone(soundEnabled, 'dialogue');
    setActiveSpeaker(id);
  };

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="scroll-mt-16 relative py-24 lg:py-32 overflow-hidden border-t border-white/10"
      style={{
        background:
          'linear-gradient(180deg, #0E1424 0%, #10192D 55%, #0C1220 100%)',
      }}
    >
      {/* Parallax Midground Skyline */}
      <svg
        ref={skylineRef}
        aria-hidden="true"
        viewBox="0 0 1600 280"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-44 left-0 w-[112%] h-52 opacity-35"
      >
        <path
          d="M0 280 V180 H130 V120 H220 V180 H340 V90 H450 V180 H590 V135 H700 V180 H840 V75 H945 V180 H1090 V115 H1210 V180 H1360 V95 H1480 V180 H1600 V280 Z"
          fill="#1B2742"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-400 mb-3 flex items-center gap-2">
              <span className="font-mono-tabular">Chapter 02</span>
              <span aria-hidden="true">·</span>
              <span>The Story Begins</span>
            </p>
            <h2 className="font-['Outfit'] text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Walking From Vision to Alignment
            </h2>
          </div>

          {/* Interactive Stride Control */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="text-xs text-slate-400">Scroll pace</span>
            <div className="flex items-center gap-1 p-1 rounded-lg story-surface">
              <button
                type="button"
                onClick={() => {
                  playStoryTone(soundEnabled, 'click');
                  setPaceMode('walk');
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  paceMode === 'walk'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Walk
              </button>
              <button
                type="button"
                onClick={() => {
                  playStoryTone(soundEnabled, 'click');
                  setPaceMode('run');
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  paceMode === 'run'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Sprint Pace
              </button>
            </div>
          </div>
        </div>

        {/* Three Story Milestones */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {MILESTONES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.index}
                className="story-surface rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono-tabular text-xs font-semibold text-blue-400">
                      {item.index}. {item.title}
                    </span>
                    <Icon className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  </div>
                  <p className="text-base text-slate-100 leading-relaxed mb-6">
                    {item.summary}
                  </p>
                </div>

                <p className="text-xs text-slate-400 pt-4 border-t border-white/10 leading-relaxed">
                  {item.meta}
                </p>
              </article>
            );
          })}
        </div>

        {/* Interactive Architectural Promenade Stage */}
        <div className="story-surface-elevated rounded-3xl p-6 sm:p-8 overflow-hidden">
          {/* Active Plaza Dialogue */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-4 border-b border-white/10">
            <div>
              <p className="text-xs font-semibold text-amber-400 mb-1">
                {PLAZA_DIALOGUES[activeSpeaker].speaker}
              </p>
              <p className="text-sm sm:text-base text-slate-100">
                &ldquo;{PLAZA_DIALOGUES[activeSpeaker].line}&rdquo;
              </p>
            </div>
            <p className="text-xs text-slate-400 whitespace-nowrap shrink-0">
              Click any character below to switch speaker
            </p>
          </div>

          {/* Promenade Visual Stage */}
          <div className="relative h-64 sm:h-72 flex items-end justify-between px-2 sm:px-8 pt-4">
            {/* Promenade Bridge Deck */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-0 right-0 h-10 rounded-xl bg-gradient-to-b from-[#1E293B] to-[#0F172A] border-t border-white/15"
            >
              <div className="h-full flex items-center justify-around px-6">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="w-10 h-1 rounded-full bg-blue-400/25"
                  />
                ))}
              </div>
            </div>

            {/* Scroll-Driven Walking Yaqoot */}
            <div ref={walkerTrackRef} className="relative z-10 pb-2">
              <AnimatedCharacter
                character="yaqoot"
                pose={
                  isMoving
                    ? paceMode
                    : activeSpeaker === 'yaqoot'
                      ? 'talk'
                      : 'stand'
                }
                expression={activeSpeaker === 'yaqoot' ? 'happy' : 'neutral'}
                isTalking={!isMoving && activeSpeaker === 'yaqoot'}
                facing="right"
                size={210}
                reducedMotion={reducedMotion}
                label="Yaqoot on the promenade"
                onClick={() => handleSelectSpeaker('yaqoot')}
              />
            </div>

            {/* Colleagues Waiting on the Plaza */}
            <div className="relative z-10 flex items-end gap-1 sm:gap-4 pb-2">
              <AnimatedCharacter
                character="maya"
                pose={activeSpeaker === 'maya' ? 'talk' : 'stand'}
                expression={activeSpeaker === 'maya' ? 'happy' : 'focused'}
                isTalking={activeSpeaker === 'maya'}
                facing="left"
                size={195}
                reducedMotion={reducedMotion}
                label="Maya, Lead Systems Engineer"
                onClick={() => handleSelectSpeaker('maya')}
              />
              <div className="hidden sm:block">
                <AnimatedCharacter
                  character="tariq"
                  pose={activeSpeaker === 'tariq' ? 'wave' : 'stand'}
                  expression={activeSpeaker === 'tariq' ? 'happy' : 'neutral'}
                  isTalking={activeSpeaker === 'tariq'}
                  facing="left"
                  size={195}
                  reducedMotion={reducedMotion}
                  label="Tariq, Principal Product Designer"
                  onClick={() => handleSelectSpeaker('tariq')}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
