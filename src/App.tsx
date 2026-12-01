import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

import EnvironmentBackdrop from './components/EnvironmentBackdrop';
import ExperienceControls from './components/ExperienceControls';
import Navigation from './components/Navigation';
import IntroScene from './sections/IntroScene';
import JourneyScene from './sections/JourneyScene';
import WorkScene from './sections/WorkScene';
import TeamScene from './sections/TeamScene';
import ContactScene from './sections/ContactScene';
import { playStoryTone } from './lib/sound';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [reducedMotion]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      playStoryTone(true, 'click');
    }
  };

  const handleToggleMotion = () => {
    playStoryTone(soundEnabled, 'click');
    setReducedMotion((prev) => !prev);
  };

  return (
    <div className="relative min-h-screen bg-[#0A0D16] text-slate-50">
      <EnvironmentBackdrop reducedMotion={reducedMotion} />

      <Navigation
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        reducedMotion={reducedMotion}
        onToggleMotion={handleToggleMotion}
      />

      <main className="relative z-10">
        <IntroScene reducedMotion={reducedMotion} soundEnabled={soundEnabled} />
        <JourneyScene reducedMotion={reducedMotion} soundEnabled={soundEnabled} />
        <WorkScene reducedMotion={reducedMotion} soundEnabled={soundEnabled} />
        <TeamScene reducedMotion={reducedMotion} soundEnabled={soundEnabled} />
        <ContactScene reducedMotion={reducedMotion} soundEnabled={soundEnabled} />
      </main>

      <ExperienceControls
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        reducedMotion={reducedMotion}
        onToggleMotion={handleToggleMotion}
      />
    </div>
  );
}
