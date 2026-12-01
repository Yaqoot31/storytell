import { Volume2, VolumeX, Sparkles } from 'lucide-react';

interface ExperienceControlsProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  reducedMotion: boolean;
  onToggleMotion: () => void;
}

export default function ExperienceControls({
  soundEnabled,
  onToggleSound,
  reducedMotion,
  onToggleMotion,
}: ExperienceControlsProps) {
  return (
    <div
      role="region"
      aria-label="Experience preferences"
      className="fixed bottom-5 left-5 z-[80] hidden sm:flex items-center gap-1 p-1 rounded-xl story-surface"
    >
      <button
        type="button"
        onClick={onToggleSound}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
          soundEnabled
            ? 'bg-[#2563EB] text-white'
            : 'text-slate-300 hover:text-white hover:bg-white/5'
        }`}
        aria-pressed={soundEnabled}
        aria-label={soundEnabled ? 'Mute interaction sound' : 'Enable interaction sound'}
      >
        {soundEnabled ? (
          <Volume2 className="w-3.5 h-3.5" />
        ) : (
          <VolumeX className="w-3.5 h-3.5" />
        )}
        <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
      </button>

      <button
        type="button"
        onClick={onToggleMotion}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
          reducedMotion
            ? 'bg-amber-500/20 text-amber-300'
            : 'text-slate-300 hover:text-white hover:bg-white/5'
        }`}
        aria-pressed={reducedMotion}
        aria-label={reducedMotion ? 'Enable full character animations' : 'Switch to reduced motion'}
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span>{reducedMotion ? 'Calm Motion' : 'Full Motion'}</span>
      </button>
    </div>
  );
}
