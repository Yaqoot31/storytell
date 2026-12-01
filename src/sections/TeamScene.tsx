import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import AnimatedCharacter from '@/components/characters/AnimatedCharacter';
import { TEAM_PERSONAS } from '@/data/portfolioData';
import { playStoryTone } from '@/lib/sound';
import type { CharacterId } from '@/types/story';

interface TeamSceneProps {
  reducedMotion: boolean;
  soundEnabled: boolean;
}

const LEADERSHIP_PILLARS = [
  'Communication',
  'Leadership',
  'Collaboration',
  'Innovation',
];

export default function TeamScene({
  reducedMotion,
  soundEnabled,
}: TeamSceneProps) {
  const [selectedId, setSelectedId] = useState<CharacterId>('yaqoot');
  const [isSyncRunning, setIsSyncRunning] = useState(false);
  const timersRef = useRef<number[]>([]);

  const activePersona =
    TEAM_PERSONAS.find((member) => member.id === selectedId) ?? TEAM_PERSONAS[0];

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleSelectCharacter = (id: CharacterId) => {
    clearTimers();
    setIsSyncRunning(false);
    playStoryTone(soundEnabled, 'dialogue');
    setSelectedId(id);
  };

  const handleRunTeamSync = () => {
    clearTimers();
    playStoryTone(soundEnabled, 'click');
    setIsSyncRunning(true);
    setSelectedId('tariq');

    const t1 = window.setTimeout(() => {
      playStoryTone(soundEnabled, 'dialogue');
      setSelectedId('maya');
    }, 2200);

    const t2 = window.setTimeout(() => {
      playStoryTone(soundEnabled, 'dialogue');
      setSelectedId('yaqoot');
    }, 4400);

    const t3 = window.setTimeout(() => {
      setIsSyncRunning(false);
    }, 6800);

    timersRef.current = [t1, t2, t3];
  };

  return (
    <section
      id="team"
      className="scroll-mt-16 relative py-24 lg:py-32 border-t border-white/10"
      style={{
        background:
          'radial-gradient(ellipse 70% 45% at 70% 40%, rgba(245, 158, 11, 0.08), transparent 65%), linear-gradient(180deg, #090D16 0%, #0E1526 100%)',
      }}
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-400 mb-3 flex items-center gap-2">
              <span className="font-mono-tabular">Chapter 04</span>
              <span aria-hidden="true">·</span>
              <span>Interactive Exploration</span>
            </p>
            <h2 className="font-['Outfit'] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Great Products Are Built by Great Teams
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Click any team member at the studio table to hear how design,
              engineering, and project management move in sync—or play the full
              team standup sequence.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRunTeamSync}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Play className="w-4 h-4" />
            <span>{isSyncRunning ? 'Playing Standup...' : 'Run Team Sync'}</span>
          </button>
        </div>

        {/* Interactive Team Stage */}
        <div className="story-surface-elevated rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Three Articulated Characters Around Studio Table */}
            <div className="lg:col-span-7 relative rounded-2xl bg-[#0A0E19] border border-white/10 pt-8 pb-6 px-4 flex flex-col items-center justify-end min-h-[340px]">
              <div className="w-full flex items-end justify-center gap-2 sm:gap-8">
                {TEAM_PERSONAS.map((member) => {
                  const isSelected = member.id === selectedId;
                  return (
                    <div
                      key={member.id}
                      className={`flex flex-col items-center transition-opacity duration-200 ${
                        isSelected ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      <AnimatedCharacter
                        character={member.id}
                        pose={isSelected ? member.pose : 'stand'}
                        expression={isSelected ? member.expression : 'neutral'}
                        isTalking={isSelected}
                        facing={member.id === 'tariq' ? 'left' : 'right'}
                        size={195}
                        reducedMotion={reducedMotion}
                        label={`Select ${member.name}, ${member.role}`}
                        onClick={() => handleSelectCharacter(member.id)}
                      />
                      <button
                        type="button"
                        onClick={() => handleSelectCharacter(member.id)}
                        className={`mt-2 px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#2563EB] text-white'
                            : 'text-slate-300 hover:text-white bg-white/5'
                        }`}
                      >
                        {member.name}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Collaborative Table Bar */}
              <div
                aria-hidden="true"
                className="mt-4 w-full max-w-xl h-2 rounded-full bg-gradient-to-r from-transparent via-blue-500/40 to-transparent"
              />
            </div>

            {/* Right: Selected Character Dialogue & Leadership Context */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div
                key={activePersona.id}
                className="dialogue-enter rounded-2xl bg-[#0D1322] border border-white/12 p-6 sm:p-7"
              >
                <p className="text-xs text-slate-400 mb-2 flex items-center gap-2">
                  <span className="font-semibold text-amber-400">
                    {activePersona.name}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activePersona.role}</span>
                </p>

                <blockquote className="font-['Outfit'] text-xl sm:text-2xl font-semibold text-white leading-snug mb-4">
                  &ldquo;{activePersona.quote}&rdquo;
                </blockquote>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">
                  {activePersona.detail}
                </p>

                <p className="text-xs font-medium text-blue-400 pt-4 border-t border-white/10">
                  Focus Pillar: {activePersona.pillar}
                </p>
              </div>

              {/* Leadership Pillars — Clean Typographic Row */}
              <div className="pt-2">
                <p className="text-xs text-slate-400 mb-2">Core Team Values</p>
                <p className="text-sm sm:text-base font-medium text-slate-100">
                  {LEADERSHIP_PILLARS.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
