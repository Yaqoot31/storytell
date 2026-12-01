import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Users,
  X,
} from 'lucide-react';
import AnimatedCharacter from '@/components/characters/AnimatedCharacter';
import { DELIVERY_MODES, PROJECTS } from '@/data/portfolioData';
import { playStoryTone } from '@/lib/sound';
import type { CharacterPose, ProjectCaseStudy } from '@/types/story';

interface WorkSceneProps {
  reducedMotion: boolean;
  soundEnabled: boolean;
}

export default function WorkScene({
  reducedMotion,
  soundEnabled,
}: WorkSceneProps) {
  const [selectedModeId, setSelectedModeId] =
    useState<(typeof DELIVERY_MODES)[number]['id']>('roadmap');
  const [deskPose, setDeskPose] = useState<CharacterPose>('sit');
  const [isTalking, setIsTalking] = useState(false);
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  const activeMode =
    DELIVERY_MODES.find((m) => m.id === selectedModeId) ?? DELIVERY_MODES[0];

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  // Close modal with Escape key
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const handleSelectMode = (modeId: (typeof DELIVERY_MODES)[number]['id']) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    playStoryTone(soundEnabled, 'click');
    setSelectedModeId(modeId);
    setDeskPose('point');
    setIsTalking(true);
    timerRef.current = window.setTimeout(() => {
      setIsTalking(false);
      setDeskPose('sit');
    }, 2400);
  };

  const handleDeskCharacterClick = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    playStoryTone(soundEnabled, 'dialogue');
    const nextPose: CharacterPose = deskPose === 'sit' ? 'point' : 'sit';
    setDeskPose(nextPose);
    setIsTalking(nextPose === 'point');
    if (nextPose === 'point') {
      timerRef.current = window.setTimeout(() => {
        setIsTalking(false);
        setDeskPose('sit');
      }, 2400);
    }
  };

  const handleOpenProject = (project: ProjectCaseStudy) => {
    playStoryTone(soundEnabled, 'click');
    setSelectedProject(project);
  };

  return (
    <section
      id="work"
      className="scroll-mt-16 relative py-24 lg:py-32 border-t border-white/10"
      style={{
        background:
          'radial-gradient(ellipse 65% 50% at 25% 30%, rgba(37, 99, 235, 0.14), transparent 60%), linear-gradient(180deg, #0C1220 0%, #090D16 100%)',
      }}
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-blue-400 mb-3 flex items-center gap-2">
            <span className="font-mono-tabular">Chapter 03</span>
            <span aria-hidden="true">·</span>
            <span>The Main Experience</span>
          </p>
          <h2 className="font-['Outfit'] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Inside the Delivery Studio
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Switch delivery modes to watch how Yaqoot orchestrates roadmaps, daily
            sprint momentum, and proactive risk mitigation—then open any shipped
            case study below.
          </p>
        </div>

        {/* Interactive Workstation + Live Delivery Simulator */}
        <div className="story-surface-elevated rounded-3xl p-6 sm:p-8 lg:p-10 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Animated Seated Yaqoot at Layered Workstation */}
            <div className="lg:col-span-5 relative flex flex-col justify-between rounded-2xl bg-[#0A0E19] border border-white/10 pt-6 pb-5 px-5 min-h-[370px] overflow-hidden">
              {/* Live Studio Telemetry Screen */}
              <div className="relative z-10 w-full rounded-xl bg-[#131B2E] border border-blue-500/30 p-3.5 shadow-lg">
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                  <span className="font-semibold text-blue-400">
                    {activeMode.label}
                  </span>
                  <span className="font-mono-tabular">Live View</span>
                </div>
                <div className="space-y-2">
                  {activeMode.steps.map((step) => (
                    <div key={step.phase}>
                      <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                        <span>{step.phase}</span>
                        <span className="font-mono-tabular text-amber-400">
                          {step.status}
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#2563EB] transition-all duration-500"
                          style={{ width: `${step.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Layered Seated Character + Ergonomic Chair + Studio Desk */}
              <div className="relative mt-4 h-48 flex items-end justify-center">
                {/* Chair Backrest behind Yaqoot */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-6 left-1/2 -translate-x-12 w-12 h-24 rounded-t-xl bg-[#1A2236] border border-white/10"
                />

                {/* Seated Yaqoot */}
                <div className="relative z-10 -translate-x-5 translate-y-2">
                  <AnimatedCharacter
                    character="yaqoot"
                    pose={deskPose}
                    expression={isTalking ? 'happy' : 'focused'}
                    isTalking={isTalking}
                    facing="right"
                    size={195}
                    reducedMotion={reducedMotion}
                    label="Click Yaqoot at his workstation"
                    onClick={handleDeskCharacterClick}
                  />
                </div>

                {/* Open Laptop on Desk in front of Yaqoot's hands */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-14 left-1/2 translate-x-2 z-20 flex items-end"
                >
                  <div className="w-12 h-1.5 bg-slate-400 rounded-l-sm" />
                  <div className="w-2 h-10 bg-slate-200 rounded-t-sm -skew-x-12 border-r border-blue-400/70" />
                </div>

                {/* Desk Slab masking lower legs cleanly */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-3 right-3 z-20 h-14 rounded-t-xl bg-gradient-to-b from-[#232D45] to-[#121829] border-t border-white/20 flex items-center justify-between px-6"
                >
                  <span className="w-12 h-1 rounded-full bg-white/15" />
                  <span className="text-[11px] text-slate-400">
                    Click Yaqoot to gesture
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Interactive Delivery Mode Controls & Explanation */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              {/* Segmented Mode Selector */}
              <div
                role="tablist"
                aria-label="Delivery workflow demonstration"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0A0D16] border border-white/10 self-start"
              >
                {DELIVERY_MODES.map((mode) => {
                  const active = mode.id === selectedModeId;
                  return (
                    <button
                      key={mode.id}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => handleSelectMode(mode.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#2563EB] text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              <div>
                <h3 className="font-['Outfit'] text-2xl sm:text-3xl font-bold text-white mb-3">
                  {activeMode.headline}
                </h3>
                <p className="text-base text-slate-300 leading-relaxed mb-6">
                  {activeMode.summary}
                </p>

                {/* Yaqoot's Studio Note */}
                <div className="rounded-2xl bg-[#0D1322] border border-white/10 p-5">
                  <p className="text-xs font-semibold text-amber-400 mb-1.5">
                    Yaqoot&apos;s Principle
                  </p>
                  <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                    &ldquo;{activeMode.yaqootLine}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Works / Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => handleOpenProject(project)}
              className="group text-left story-surface rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/40"
            >
              <div>
                <p className="text-xs text-slate-400 mb-3 flex items-center gap-2">
                  <span className="font-mono-tabular text-blue-400">
                    0{idx + 1}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.timeframe}</span>
                </p>

                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-['Outfit'] text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-blue-400 shrink-0 transition-colors" />
                </div>

                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  {project.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>{project.role}</span>
                <span className="font-mono-tabular text-slate-200 font-medium">
                  {project.metrics.completion}% Complete
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="story-surface-elevated rounded-3xl p-6 sm:p-8 max-w-xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <p className="text-xs text-slate-400 mb-1.5 flex items-center gap-2">
                    <span>{selectedProject.role}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">
                      {selectedProject.timeframe}
                    </span>
                  </p>
                  <h3
                    id="case-study-title"
                    className="font-['Outfit'] text-2xl sm:text-3xl font-bold text-white"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-6">
                {selectedProject.details}
              </p>

              {/* Key Outcome */}
              <div className="rounded-xl bg-[#0A0D16] border border-white/10 p-4 mb-6">
                <p className="text-xs text-amber-400 font-semibold mb-1">
                  Outcome
                </p>
                <p className="text-sm text-slate-100">{selectedProject.impact}</p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/10 mb-6">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Users className="w-3.5 h-3.5 text-blue-400" />
                    <span>Team Size</span>
                  </div>
                  <p className="font-['Outfit'] font-mono-tabular text-xl font-bold text-white">
                    {selectedProject.metrics.team}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-blue-400" />
                    <span>Sprints</span>
                  </div>
                  <p className="font-['Outfit'] font-mono-tabular text-xl font-bold text-white">
                    {selectedProject.metrics.sprints}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                    <span>Completion</span>
                  </div>
                  <p className="font-['Outfit'] font-mono-tabular text-xl font-bold text-white">
                    {selectedProject.metrics.completion}%
                  </p>
                </div>
              </div>

              {/* Unboxed Tech Stack */}
              <div>
                <p className="text-xs font-medium text-slate-400 mb-2">
                  Technology &amp; Toolchain
                </p>
                <p className="text-sm text-slate-100 font-medium">
                  {selectedProject.tech.join(' · ')}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
