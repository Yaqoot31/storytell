import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, MessageSquare } from 'lucide-react';
import AnimatedCharacter from '@/components/characters/AnimatedCharacter';
import { YAQOOT_INTRO_DIALOGUES } from '@/data/portfolioData';
import { playStoryTone } from '@/lib/sound';
import type { CharacterPose } from '@/types/story';

interface IntroSceneProps {
  reducedMotion: boolean;
  soundEnabled: boolean;
}

const POSE_OPTIONS: { id: CharacterPose; label: string }[] = [
  { id: 'wave', label: 'Wave' },
  { id: 'talk', label: 'Explain' },
  { id: 'walk', label: 'Walk' },
  { id: 'point', label: 'Present' },
];

export default function IntroScene({
  reducedMotion,
  soundEnabled,
}: IntroSceneProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageWalkerRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);

  const [pose, setPose] = useState<CharacterPose>(reducedMotion ? 'wave' : 'walk');
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [isTalking, setIsTalking] = useState(false);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  // Opening character entrance choreography: walks in, waves, then settles
  useEffect(() => {
    clearTimers();
    if (reducedMotion) {
      const frame = requestAnimationFrame(() => setPose('wave'));
      return () => cancelAnimationFrame(frame);
    }

    const walker = stageWalkerRef.current;
    if (!walker) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        walker,
        { x: -100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.4,
          ease: 'power2.out',
          onComplete: () => {
            setPose('wave');
            setIsTalking(true);
            const t = window.setTimeout(() => {
              setIsTalking(false);
              setPose('stand');
            }, 2200);
            timersRef.current.push(t);
          },
        }
      );
    }, sectionRef);

    return () => {
      clearTimers();
      ctx.revert();
    };
  }, [reducedMotion]);

  const handleCharacterClick = () => {
    clearTimers();
    playStoryTone(soundEnabled, 'dialogue');
    setDialogueIndex((prev) => (prev + 1) % YAQOOT_INTRO_DIALOGUES.length);
    setPose('talk');
    setIsTalking(true);
    const t = window.setTimeout(() => {
      setIsTalking(false);
    }, 2400);
    timersRef.current.push(t);
  };

  const handleSelectPose = (nextPose: CharacterPose) => {
    clearTimers();
    playStoryTone(soundEnabled, 'click');
    setPose(nextPose);
    setIsTalking(nextPose === 'talk');
  };

  const scrollToSection = (id: string) => {
    playStoryTone(soundEnabled, 'click');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="intro"
      ref={sectionRef}
      className="scroll-mt-16 relative min-h-screen pt-24 pb-12 flex flex-col justify-between overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 80% 55% at 72% 28%, rgba(37, 99, 235, 0.16), transparent 65%), radial-gradient(ellipse 65% 45% at 85% 68%, rgba(245, 158, 11, 0.10), transparent 60%), linear-gradient(180deg, #090D16 0%, #0E1424 100%)',
      }}
    >
      {/* Architectural Horizon SVG Layer */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-56 sm:h-72 opacity-40"
      >
        <path
          d="M0 360 V220 H110 V165 H185 V220 H260 V135 H355 V220 H440 V175 H540 V220 H660 V110 H760 V220 H890 V150 H990 V220 H1110 V125 H1220 V220 H1340 V170 H1440 V360 Z"
          fill="#131B2E"
        />
        <path
          d="M0 360 V255 H160 V200 H245 V255 H420 V190 H515 V255 H710 V175 H810 V255 H1030 V195 H1145 V255 H1310 V210 H1440 V360 Z"
          fill="#0B101D"
        />
      </svg>

      {/* Main Split Content */}
      <div className="relative z-10 mx-auto max-w-[1440px] w-full px-6 lg:px-12 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
          {/* Left Column: Editorial Story Lead */}
          <div className="lg:col-span-6 flex flex-col justify-center py-4">
            <p className="text-sm font-medium text-blue-400 mb-4 flex items-center gap-2">
              <span className="font-mono-tabular">Chapter 01</span>
              <span aria-hidden="true">·</span>
              <span>IT Project Manager &amp; Software Delivery Lead</span>
            </p>

            <h1 className="font-['Outfit'] text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] mb-6 max-w-2xl">
              Turning Complex Ideas into Shipped Products.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-8">
              Step inside Yaqoot&apos;s interactive studio—a visual story of how product
              roadmaps, cross-functional engineering squads, and calm leadership turn
              ambitious software concepts into reliable releases.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('journey')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white font-semibold text-base transition-colors whitespace-nowrap shrink-0"
              >
                <span>Begin the Story</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('work')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-slate-100 font-medium text-base transition-colors whitespace-nowrap shrink-0"
              >
                Explore Case Studies
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Animated Character Stage */}
          <div className="lg:col-span-6 flex flex-col justify-between story-surface-elevated rounded-3xl p-6 sm:p-8 min-h-[420px]">
            {/* Stage Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div className="text-xs text-slate-400 flex items-center gap-2">
                <span className="font-semibold text-slate-200">Studio Terrace</span>
                <span aria-hidden="true">·</span>
                <span>Click Yaqoot to interact</span>
              </div>

              {/* Pose Controls */}
              <div
                role="group"
                aria-label="Character animation pose"
                className="flex items-center gap-1 p-1 rounded-lg bg-[#0A0D16]/70 border border-white/10"
              >
                {POSE_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectPose(item.id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      pose === item.id
                        ? 'bg-[#2563EB] text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Stage Floor & Character */}
            <div className="relative flex-1 flex flex-col sm:flex-row items-center justify-center gap-6 py-6">
              <div ref={stageWalkerRef} className="shrink-0">
                <AnimatedCharacter
                  character="yaqoot"
                  pose={pose}
                  expression={isTalking ? 'happy' : 'neutral'}
                  isTalking={isTalking}
                  size={250}
                  reducedMotion={reducedMotion}
                  label="Interact with Yaqoot"
                  onClick={handleCharacterClick}
                />
              </div>

              {/* Interactive Dialogue Bubble */}
              <div className="max-w-xs w-full">
                <div
                  key={dialogueIndex}
                  className="dialogue-enter rounded-2xl bg-[#0D1322] border border-white/12 p-5"
                >
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span className="font-semibold text-amber-400">Yaqoot</span>
                    <span className="font-mono-tabular">
                      0{dialogueIndex + 1} / 0{YAQOOT_INTRO_DIALOGUES.length}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-100 leading-relaxed mb-4">
                    &ldquo;{YAQOOT_INTRO_DIALOGUES[dialogueIndex]}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={handleCharacterClick}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Next dialogue line</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Stage Floor Line */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          </div>
        </div>

        {/* Full-Width Quantitative Proof Strip Below Split */}
        <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-['Outfit'] font-mono-tabular text-2xl sm:text-3xl font-bold text-white">
              5+ Years
            </p>
            <p className="text-sm text-slate-400 mt-1">
              Shipping web &amp; mobile products
            </p>
          </div>
          <div>
            <p className="font-['Outfit'] font-mono-tabular text-2xl sm:text-3xl font-bold text-white">
              3 Platforms
            </p>
            <p className="text-sm text-slate-400 mt-1">
              iOS, Android &amp; Web in 6 sprints
            </p>
          </div>
          <div>
            <p className="font-['Outfit'] font-mono-tabular text-2xl sm:text-3xl font-bold text-white">
              200%
            </p>
            <p className="text-sm text-slate-400 mt-1">
              Enterprise adoption in 90 days
            </p>
          </div>
          <div>
            <p className="font-['Outfit'] font-mono-tabular text-2xl sm:text-3xl font-bold text-white">
              12–15
            </p>
            <p className="text-sm text-slate-400 mt-1">
              Cross-functional specialists led
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
