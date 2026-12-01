import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import AnimatedCharacter from '@/components/characters/AnimatedCharacter';
import { playStoryTone } from '@/lib/sound';
import type { CharacterPose } from '@/types/story';

interface ContactSceneProps {
  reducedMotion: boolean;
  soundEnabled: boolean;
}

export default function ContactScene({
  reducedMotion,
  soundEnabled,
}: ContactSceneProps) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [pose, setPose] = useState<CharacterPose>('wave');
  const [yaqootReply, setYaqootReply] = useState(
    'Thanks for walking through my story. Have a product roadmap or team challenge in mind? Let’s talk.'
  );
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (timerRef.current) window.clearTimeout(timerRef.current);
    playStoryTone(soundEnabled, 'success');
    setSubmitted(true);
    setPose('wave');
    setYaqootReply(
      `Thanks, ${formData.name || 'friend'}! I’ve received your note and will reply within 24 hours.`
    );
    timerRef.current = window.setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4500);
  };

  const handleCharacterClick = () => {
    playStoryTone(soundEnabled, 'dialogue');
    setPose((prev) => (prev === 'wave' ? 'talk' : 'wave'));
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 relative pt-24 pb-10 border-t border-white/10 overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 75% 55% at 75% 25%, rgba(245, 158, 11, 0.14), transparent 62%), radial-gradient(ellipse 60% 50% at 25% 75%, rgba(37, 99, 235, 0.16), transparent 65%), linear-gradient(180deg, #0E1526 0%, #070A12 100%)',
      }}
    >
      {/* Twilight Skyline Silhouette */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-44 opacity-45"
      >
        <path
          d="M0 240 V150 H95 V110 H175 V150 H290 V80 H380 V150 H520 V120 H630 V150 H780 V65 H890 V150 H1035 V105 H1160 V150 H1300 V95 H1440 V240 Z"
          fill="#05070D"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
          {/* Left: Contact Form */}
          <div className="lg:col-span-6 story-surface-elevated rounded-3xl p-6 sm:p-8 lg:p-10">
            <p className="text-sm font-medium text-blue-400 mb-3 flex items-center gap-2">
              <span className="font-mono-tabular">Chapter 05</span>
              <span aria-hidden="true">·</span>
              <span>Final Message</span>
            </p>

            <h2 className="font-['Outfit'] text-3xl sm:text-4xl font-bold text-white mb-3">
              Let&apos;s Build Something Together
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mb-7 leading-relaxed">
              Have a project in mind? Send a message and I&apos;ll get back within
              24 hours.
            </p>

            {submitted ? (
              <div className="py-10 text-center rounded-2xl bg-[#0A0D16] border border-white/10 px-6">
                <CheckCircle2 className="w-12 h-12 text-amber-400 mx-auto mb-4" />
                <h3 className="font-['Outfit'] text-2xl font-bold text-white mb-2">
                  Message Sent
                </h3>
                <p className="text-sm text-slate-300">
                  Thank you for reaching out. I&apos;ll follow up shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0D16] border border-white/15 focus:border-[#2563EB] focus:outline-none text-sm text-white placeholder:text-slate-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0D16] border border-white/15 focus:border-[#2563EB] focus:outline-none text-sm text-white placeholder:text-slate-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell me about your roadmap, timeline, or team..."
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0D16] border border-white/15 focus:border-[#2563EB] focus:outline-none text-sm text-white placeholder:text-slate-500 resize-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white font-semibold text-base transition-colors"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* Direct Channels */}
            <div className="mt-7 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-slate-400">Direct channels</span>
              <div className="flex items-center gap-3">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#2563EB] text-slate-200 hover:text-white flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#2563EB] text-slate-200 hover:text-white flex items-center justify-center transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="mailto:yaqoot@example.com"
                  aria-label="Email Yaqoot"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#2563EB] text-slate-200 hover:text-white flex items-center justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Yaqoot Twilight Farewell */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center text-center">
            <div className="story-surface rounded-2xl p-5 max-w-md mb-6">
              <p className="text-xs font-semibold text-amber-400 mb-1.5">
                Yaqoot · Twilight Terrace
              </p>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                &ldquo;{yaqootReply}&rdquo;
              </p>
            </div>

            <AnimatedCharacter
              character="yaqoot"
              pose={pose}
              expression="happy"
              isTalking={pose === 'talk' || submitted}
              facing="left"
              size={270}
              reducedMotion={reducedMotion}
              label="Yaqoot waving farewell"
              onClick={handleCharacterClick}
            />

            <p className="text-xs text-slate-400 mt-3">
              Click Yaqoot to wave or reply
            </p>
          </div>
        </div>

        {/* Quiet Footer */}
        <footer className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Yaqoot. All rights reserved.</p>
          <p>IT Project Management &amp; Software Delivery Portfolio</p>
        </footer>
      </div>
    </section>
  );
}
