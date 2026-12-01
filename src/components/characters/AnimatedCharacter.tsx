import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import type {
  CharacterExpression,
  CharacterId,
  CharacterPose,
} from '@/types/story';

interface AnimatedCharacterProps {
  character?: CharacterId;
  pose?: CharacterPose;
  expression?: CharacterExpression;
  isTalking?: boolean;
  facing?: 'left' | 'right';
  size?: number;
  reducedMotion?: boolean;
  interactive?: boolean;
  label?: string;
  onClick?: () => void;
  onHoverChange?: (hovered: boolean) => void;
  className?: string;
}

interface CharacterStyle {
  skin: string;
  skinShadow: string;
  hair: string;
  hairHighlight: string;
  eyeColor: string;
  jacket: string;
  jacketDark: string;
  accent: string;
  shirt: string;
  trousers: string;
  shoes: string;
  hasGlasses: boolean;
  hasStubble: boolean;
  hairVariant: 'yaqoot' | 'maya' | 'tariq';
}

const CHARACTER_STYLES: Record<CharacterId, CharacterStyle> = {
  yaqoot: {
    skin: '#E3B290',
    skinShadow: '#C8926E',
    hair: '#171B26',
    hairHighlight: '#2D3548',
    eyeColor: '#1E293B',
    jacket: '#1E293B',
    jacketDark: '#0F172A',
    accent: '#2563EB',
    shirt: '#F8FAFC',
    trousers: '#111827',
    shoes: '#1E293B',
    hasGlasses: true,
    hasStubble: false,
    hairVariant: 'yaqoot',
  },
  maya: {
    skin: '#BD7E5B',
    skinShadow: '#9F6444',
    hair: '#231715',
    hairHighlight: '#47302A',
    eyeColor: '#291D1A',
    jacket: '#283246',
    jacketDark: '#171F30',
    accent: '#F59E0B',
    shirt: '#F1F5F9',
    trousers: '#161C29',
    shoes: '#0F172A',
    hasGlasses: false,
    hasStubble: false,
    hairVariant: 'maya',
  },
  tariq: {
    skin: '#A1684A',
    skinShadow: '#844F35',
    hair: '#141720',
    hairHighlight: '#2B3142',
    eyeColor: '#1E1B18',
    jacket: '#24352F',
    jacketDark: '#16221E',
    accent: '#38BDF8',
    shirt: '#E2E8F0',
    trousers: '#171B24',
    shoes: '#0F172A',
    hasGlasses: false,
    hasStubble: true,
    hairVariant: 'tariq',
  },
};

export default function AnimatedCharacter({
  character = 'yaqoot',
  pose = 'stand',
  expression = 'neutral',
  isTalking = false,
  facing = 'right',
  size = 240,
  reducedMotion = false,
  interactive = true,
  label,
  onClick,
  onHoverChange,
  className = '',
}: AnimatedCharacterProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  // Nested pivot refs (all rotate cleanly around local 0,0)
  const pelvisRef = useRef<SVGGElement>(null);
  const torsoRef = useRef<SVGGElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const eyelidsRef = useRef<SVGGElement>(null);
  const mouthSmileRef = useRef<SVGPathElement>(null);
  const mouthOpenRef = useRef<SVGEllipseElement>(null);

  const backShoulderRef = useRef<SVGGElement>(null);
  const backElbowRef = useRef<SVGGElement>(null);
  const frontShoulderRef = useRef<SVGGElement>(null);
  const frontElbowRef = useRef<SVGGElement>(null);

  const backHipRef = useRef<SVGGElement>(null);
  const backKneeRef = useRef<SVGGElement>(null);
  const frontHipRef = useRef<SVGGElement>(null);
  const frontKneeRef = useRef<SVGGElement>(null);

  const [hovered, setHovered] = useState(false);
  const style = CHARACTER_STYLES[character];

  // Pose & Articulated Limb Kinematics
  useEffect(() => {
    const pelvis = pelvisRef.current;
    if (!pelvis) return;

    const ctx = gsap.context(() => {
      const setNeutral = (duration = 0.3) => {
        gsap.to(pelvisRef.current, { y: 0, rotation: 0, duration, ease: 'power2.out' });
        gsap.to(torsoRef.current, { rotation: 0, scaleY: 1, duration, ease: 'power2.out' });
        gsap.to(headRef.current, { rotation: 0, y: 0, duration, ease: 'power2.out' });

        gsap.to(backShoulderRef.current, { rotation: 10, duration, ease: 'power2.out' });
        gsap.to(backElbowRef.current, { rotation: -12, duration, ease: 'power2.out' });
        gsap.to(frontShoulderRef.current, { rotation: -8, duration, ease: 'power2.out' });
        gsap.to(frontElbowRef.current, { rotation: -10, duration, ease: 'power2.out' });

        gsap.to(backHipRef.current, { rotation: 4, duration, ease: 'power2.out' });
        gsap.to(backKneeRef.current, { rotation: 0, duration, ease: 'power2.out' });
        gsap.to(frontHipRef.current, { rotation: -4, duration, ease: 'power2.out' });
        gsap.to(frontKneeRef.current, { rotation: 0, duration, ease: 'power2.out' });
      };

      if (reducedMotion) {
        if (pose === 'sit') {
          gsap.set(pelvisRef.current, { y: 30, rotation: 0 });
          gsap.set(torsoRef.current, { rotation: 6, scaleY: 1 });
          gsap.set(headRef.current, { rotation: 4, y: 0 });
          gsap.set(backHipRef.current, { rotation: -82 });
          gsap.set(backKneeRef.current, { rotation: 84 });
          gsap.set(frontHipRef.current, { rotation: -78 });
          gsap.set(frontKneeRef.current, { rotation: 80 });
          gsap.set(backShoulderRef.current, { rotation: -44 });
          gsap.set(backElbowRef.current, { rotation: -48 });
          gsap.set(frontShoulderRef.current, { rotation: -48 });
          gsap.set(frontElbowRef.current, { rotation: -46 });
        } else if (pose === 'wave') {
          setNeutral(0.01);
          gsap.set(frontShoulderRef.current, { rotation: -135 });
          gsap.set(frontElbowRef.current, { rotation: -22 });
        } else if (pose === 'point') {
          setNeutral(0.01);
          gsap.set(frontShoulderRef.current, { rotation: -76 });
          gsap.set(frontElbowRef.current, { rotation: -8 });
        } else {
          setNeutral(0.01);
        }
        return;
      }

      if (pose === 'stand') {
        setNeutral(0.32);
        gsap.to(torsoRef.current, {
          scaleY: 1.014,
          duration: 1.9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(headRef.current, {
          rotation: 2.5,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(backShoulderRef.current, {
          rotation: 13,
          duration: 2.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(frontShoulderRef.current, {
          rotation: -12,
          duration: 2.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      } else if (pose === 'walk' || pose === 'run') {
        const isRun = pose === 'run';
        const cycle = isRun ? 0.34 : 0.54;
        const hipSwing = isRun ? 36 : 23;
        const armSwing = isRun ? 42 : 22;

        gsap.to(pelvisRef.current, {
          y: isRun ? -6 : -3.5,
          rotation: isRun ? 5 : 2,
          duration: cycle * 0.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(torsoRef.current, {
          rotation: isRun ? 8 : 3,
          duration: 0.25,
        });
        gsap.to(headRef.current, {
          rotation: -3,
          duration: cycle,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // Legs in opposite stride
        gsap.fromTo(
          frontHipRef.current,
          { rotation: -hipSwing },
          { rotation: hipSwing, duration: cycle, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );
        gsap.fromTo(
          frontKneeRef.current,
          { rotation: 6 },
          { rotation: isRun ? 44 : 24, duration: cycle, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );

        gsap.fromTo(
          backHipRef.current,
          { rotation: hipSwing },
          { rotation: -hipSwing, duration: cycle, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );
        gsap.fromTo(
          backKneeRef.current,
          { rotation: isRun ? 44 : 24 },
          { rotation: 6, duration: cycle, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );

        // Arms in counter-swing
        gsap.fromTo(
          frontShoulderRef.current,
          { rotation: armSwing },
          { rotation: -armSwing, duration: cycle, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );
        gsap.set(frontElbowRef.current, { rotation: isRun ? -68 : -22 });

        gsap.fromTo(
          backShoulderRef.current,
          { rotation: -armSwing },
          { rotation: armSwing, duration: cycle, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );
        gsap.set(backElbowRef.current, { rotation: isRun ? -68 : -22 });
      } else if (pose === 'sit') {
        gsap.to(pelvisRef.current, { y: 30, rotation: 0, duration: 0.35, ease: 'power2.out' });
        gsap.to(torsoRef.current, { rotation: 7, scaleY: 1, duration: 0.35, ease: 'power2.out' });
        gsap.to(backHipRef.current, { rotation: -82, duration: 0.35 });
        gsap.to(backKneeRef.current, { rotation: 84, duration: 0.35 });
        gsap.to(frontHipRef.current, { rotation: -78, duration: 0.35 });
        gsap.to(frontKneeRef.current, { rotation: 80, duration: 0.35 });

        gsap.to(backShoulderRef.current, { rotation: -44, duration: 0.35 });
        gsap.to(frontShoulderRef.current, { rotation: -48, duration: 0.35 });

        // Alternating typing wrists/forearms
        gsap.fromTo(
          backElbowRef.current,
          { rotation: -42 },
          { rotation: -56, duration: 0.2, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );
        gsap.fromTo(
          frontElbowRef.current,
          { rotation: -56 },
          { rotation: -42, duration: 0.2, delay: 0.1, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );

        gsap.to(headRef.current, {
          rotation: 5,
          y: 1.5,
          duration: 1.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      } else if (pose === 'wave') {
        setNeutral(0.28);
        gsap.to(torsoRef.current, { rotation: -3, duration: 0.3 });
        gsap.to(headRef.current, { rotation: 4, duration: 0.3 });
        gsap.to(frontShoulderRef.current, {
          rotation: -134,
          duration: 0.35,
          ease: 'back.out(1.4)',
        });
        gsap.fromTo(
          frontElbowRef.current,
          { rotation: -32 },
          {
            rotation: 12,
            duration: 0.36,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
      } else if (pose === 'point') {
        setNeutral(0.28);
        gsap.to(torsoRef.current, { rotation: 5, duration: 0.3 });
        gsap.to(headRef.current, { rotation: 3, duration: 0.3 });
        gsap.to(frontShoulderRef.current, {
          rotation: -78,
          duration: 0.34,
          ease: 'back.out(1.2)',
        });
        gsap.fromTo(
          frontElbowRef.current,
          { rotation: -12 },
          {
            rotation: -3,
            duration: 0.85,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
        gsap.to(backShoulderRef.current, { rotation: 16, duration: 0.3 });
      } else if (pose === 'talk') {
        setNeutral(0.28);
        gsap.to(headRef.current, {
          rotation: 4,
          duration: 0.85,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.fromTo(
          frontShoulderRef.current,
          { rotation: -32 },
          { rotation: -56, duration: 0.72, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );
        gsap.fromTo(
          frontElbowRef.current,
          { rotation: -42 },
          { rotation: -68, duration: 0.56, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );
        gsap.fromTo(
          backShoulderRef.current,
          { rotation: 18 },
          { rotation: -24, duration: 0.88, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );
        gsap.fromTo(
          backElbowRef.current,
          { rotation: -30 },
          { rotation: -52, duration: 0.68, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [pose, reducedMotion]);

  // Natural Blinking via Eyelid Overlay (zero transform-origin issues)
  useEffect(() => {
    if (reducedMotion || !eyelidsRef.current) return;

    let timerId: number;
    const blink = () => {
      if (eyelidsRef.current) {
        gsap.fromTo(
          eyelidsRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.065,
            yoyo: true,
            repeat: 1,
            ease: 'power1.inOut',
          }
        );
      }
      timerId = window.setTimeout(blink, 2500 + Math.random() * 2400);
    };

    timerId = window.setTimeout(blink, 1200);
    return () => window.clearTimeout(timerId);
  }, [reducedMotion]);

  // Talking Lip-Sync Animation
  useEffect(() => {
    const talking = isTalking || pose === 'talk';
    const openEl = mouthOpenRef.current;
    const smileEl = mouthSmileRef.current;
    if (!openEl || !smileEl) return;

    if (!talking || reducedMotion) {
      gsap.set(openEl, { opacity: 0, attr: { ry: 1.5 } });
      gsap.set(smileEl, { opacity: 1 });
      return;
    }

    gsap.set(smileEl, { opacity: 0.25 });
    gsap.set(openEl, { opacity: 1 });

    const tween = gsap.fromTo(
      openEl,
      { attr: { ry: 1.6, rx: 4.5 } },
      {
        attr: { ry: 4.4, rx: 3.8 },
        duration: 0.14,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      }
    );

    return () => {
      tween.kill();
    };
  }, [isTalking, pose, reducedMotion]);

  // Interactive Hover Nod
  useEffect(() => {
    if (!interactive || reducedMotion || !headRef.current) return;
    gsap.to(headRef.current, {
      y: hovered ? -2 : 0,
      duration: 0.18,
      ease: 'power2.out',
    });
  }, [hovered, interactive, reducedMotion]);

  const browOffset =
    expression === 'curious' ? -2.2 : expression === 'focused' ? 1.4 : -0.4;
  const mouthPath =
    expression === 'happy'
      ? 'M -6 17 Q 0 23 7 17'
      : expression === 'curious'
        ? 'M -5 19 Q 0 17 5 19'
        : 'M -6 18 Q 0 20.5 6 18';

  const flipX = facing === 'left' ? -1 : 1;

  return (
    <div
      ref={rootRef}
      className={`relative inline-flex flex-col items-center select-none ${
        interactive ? 'cursor-pointer' : ''
      } ${className}`}
      style={{ width: size * 0.72, height: size }}
      onClick={() => {
        if (interactive && onClick) onClick();
      }}
      onMouseEnter={() => {
        if (!interactive) return;
        setHovered(true);
        onHoverChange?.(true);
      }}
      onMouseLeave={() => {
        if (!interactive) return;
        setHovered(false);
        onHoverChange?.(false);
      }}
      role={interactive && onClick ? 'button' : undefined}
      tabIndex={interactive && onClick ? 0 : undefined}
      aria-label={label || `${character} interactive character`}
      onKeyDown={(e) => {
        if (interactive && onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {/* Ground Contact Shadow */}
      <div
        className="absolute bottom-1 rounded-full transition-transform duration-300"
        style={{
          width: size * 0.42,
          height: 11,
          background:
            'radial-gradient(ellipse at center, rgba(2,6,23,0.68) 0%, transparent 72%)',
          transform: hovered ? 'scaleX(1.08)' : 'scaleX(1)',
        }}
      />

      {/* Interactive Focus Halo */}
      {interactive && (
        <div
          className={`pointer-events-none absolute inset-4 rounded-full transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(37, 99, 235, 0.18), transparent 68%)',
          }}
        />
      )}

      <svg
        viewBox="0 0 200 285"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <g transform={`translate(100, 0) scale(${flipX}, 1) translate(-100, 0)`}>
          {/* PELVIS ROOT (x=100, y=168) */}
          <g transform="translate(100, 168)">
            <g ref={pelvisRef}>
              {/* BACK LEG: Hip at (-9, 4), Knee at (0, 44) */}
              <g transform="translate(-9, 4)">
                <g ref={backHipRef}>
                  <path
                    d="M -8 -2 C -9 14 -8 30 -6 46 H 7 C 9 30 9 14 8 -2 Z"
                    fill={style.trousers}
                    opacity="0.92"
                  />
                  <g transform="translate(0, 44)">
                    <g ref={backKneeRef}>
                      <path
                        d="M -6 -2 C -6 14 -5 28 -4 44 H 5 C 6 28 7 14 6 -2 Z"
                        fill={style.trousers}
                      />
                      <path
                        d="M -6 42 H 15 C 18 42 20 50 15 51 H -6 C -8 51 -8 42 -6 42 Z"
                        fill={style.shoes}
                      />
                      <path
                        d="M -5 49 H 16"
                        stroke="#475569"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </g>
                  </g>
                </g>
              </g>

              {/* FRONT LEG: Hip at (9, 4), Knee at (0, 44) */}
              <g transform="translate(9, 4)">
                <g ref={frontHipRef}>
                  <path
                    d="M -8 -2 C -9 14 -8 30 -6 46 H 7 C 9 30 9 14 8 -2 Z"
                    fill={style.trousers}
                  />
                  <g transform="translate(0, 44)">
                    <g ref={frontKneeRef}>
                      <path
                        d="M -6 -2 C -6 14 -5 28 -4 44 H 5 C 6 28 7 14 6 -2 Z"
                        fill={style.trousers}
                      />
                      <path
                        d="M -6 42 H 15 C 18 42 20 50 15 51 H -6 C -8 51 -8 42 -6 42 Z"
                        fill={style.shoes}
                      />
                      <path
                        d="M -5 49 H 16"
                        stroke="#64748B"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </g>
                  </g>
                </g>
              </g>

              {/* TORSO & UPPER BODY (Anchored at pelvis 0,0) */}
              <g ref={torsoRef}>
                {/* BACK ARM: Shoulder at (-19, -64), Elbow at (0, 34) */}
                <g transform="translate(-19, -64)">
                  <g ref={backShoulderRef}>
                    <path
                      d="M -7 -4 C -8 10 -7 24 -5 36 H 6 C 7 24 8 10 7 -4 Z"
                      fill={style.jacketDark}
                    />
                    <g transform="translate(0, 34)">
                      <g ref={backElbowRef}>
                        <path
                          d="M -5 -2 C -6 12 -5 24 -4 34 H 5 C 6 24 6 12 5 -2 Z"
                          fill={style.jacketDark}
                        />
                        {/* Sculpted Hand */}
                        <path
                          d="M -4 33 C -6 38 -5 44 0 45 C 5 45 7 39 5 33 Z"
                          fill={style.skinShadow}
                        />
                      </g>
                    </g>
                  </g>
                </g>

                {/* TAILORED TORSO */}
                {/* Shirt base */}
                <path
                  d="M -21 -66 C -21 -74 21 -74 21 -66 L 17 4 H -17 Z"
                  fill={style.shirt}
                />
                {/* Jacket Panels */}
                <path
                  d="M -23 -64 C -24 -73 -12 -75 -6 -72 L 0 -42 L 6 -72 C 12 -75 24 -73 23 -64 L 19 6 H -19 Z"
                  fill={style.jacket}
                />
                {/* Lapels & Tailoring */}
                <path
                  d="M -8 -72 L 0 -40 L -6 -35 L -14 -62 Z"
                  fill={style.jacketDark}
                />
                <path
                  d="M 8 -72 L 0 -40 L 6 -35 L 14 -62 Z"
                  fill={style.jacketDark}
                />
                {/* Pocket Accent */}
                <rect
                  x="7"
                  y="-46"
                  width="9"
                  height="3"
                  rx="1.5"
                  fill={style.accent}
                />
                {/* Maya signature collar/lanyard or Tariq mock-neck detail */}
                {style.hairVariant === 'maya' && (
                  <path
                    d="M -6 -70 L 0 -52 L 6 -70"
                    stroke={style.accent}
                    strokeWidth="2"
                    fill="none"
                  />
                )}

                {/* NECK */}
                <rect
                  x="-6.5"
                  y="-86"
                  width="13"
                  height="16"
                  rx="5"
                  fill={style.skinShadow}
                />

                {/* HEAD PIVOT (at base of skull: 0, -84) */}
                <g transform="translate(0, -84)">
                  <g ref={headRef}>
                    {/* Maya back hair */}
                    {style.hairVariant === 'maya' && (
                      <path
                        d="M -26 -30 C -30 -4 -26 14 -18 16 H 18 C 26 14 30 -4 26 -30 Z"
                        fill={style.hair}
                      />
                    )}

                    {/* Ears */}
                    <ellipse cx="-21" cy="-20" rx="4.2" ry="6" fill={style.skinShadow} />
                    <ellipse cx="21" cy="-20" rx="4.2" ry="6" fill={style.skinShadow} />

                    {/* Sculpted Jaw & Face */}
                    <path
                      d="M -20 -46 C -20 -58 20 -58 20 -46 L 20 -18 C 20 -5 10 4 0 4 C -10 4 -20 -5 -20 -18 Z"
                      fill={style.skin}
                    />

                    {/* Subtle Jaw/Cheek Shading */}
                    <path
                      d="M -19 -18 C -19 -6 -10 2 0 2 C 10 2 19 -6 19 -18 C 14 -10 7 -7 0 -7 C -7 -7 -14 -10 -19 -18 Z"
                      fill={style.skinShadow}
                      opacity="0.28"
                    />

                    {/* Tariq subtle facial hair */}
                    {style.hasStubble && (
                      <path
                        d="M -15 -14 C -14 -3 -7 3 0 3 C 7 3 14 -3 15 -14 C 11 -7 5 -4 0 -4 C -5 -4 -11 -7 -15 -14 Z"
                        fill={style.hair}
                        opacity="0.25"
                      />
                    )}

                    {/* HAIR STYLES */}
                    {style.hairVariant === 'yaqoot' && (
                      <g>
                        <path
                          d="M -22 -28 C -24 -49 -12 -60 4 -59 C 19 -58 25 -46 22 -29 C 18 -40 10 -43 -2 -42 C -12 -41 -18 -37 -22 -28 Z"
                          fill={style.hair}
                        />
                        <path
                          d="M -12 -52 C -2 -56 10 -54 16 -47"
                          stroke={style.hairHighlight}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          fill="none"
                        />
                      </g>
                    )}

                    {style.hairVariant === 'maya' && (
                      <g>
                        <path
                          d="M -23 -28 C -23 -50 -12 -60 1 -60 C 15 -60 23 -49 23 -28 C 17 -41 8 -44 -2 -42 C -13 -40 -19 -36 -23 -28 Z"
                          fill={style.hair}
                        />
                        <path
                          d="M -14 -51 C -4 -56 8 -55 15 -49"
                          stroke={style.hairHighlight}
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          fill="none"
                        />
                      </g>
                    )}

                    {style.hairVariant === 'tariq' && (
                      <g>
                        <path
                          d="M -22 -30 C -24 -47 -15 -59 0 -59 C 15 -59 24 -47 22 -30 C 17 -40 9 -43 0 -43 C -9 -43 -17 -40 -22 -30 Z"
                          fill={style.hair}
                        />
                        <circle cx="-11" cy="-51" r="4" fill={style.hair} />
                        <circle cx="0" cy="-54" r="4.5" fill={style.hair} />
                        <circle cx="11" cy="-51" r="4" fill={style.hair} />
                      </g>
                    )}

                    {/* Eyebrows */}
                    <path
                      d={`M -14 ${-30 + browOffset} Q -9 ${-32 + browOffset} -4 ${-30 + browOffset}`}
                      stroke="#1E293B"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d={`M 4 ${-30 + browOffset} Q 9 ${-32 + browOffset} 14 ${-30 + browOffset}`}
                      stroke="#1E293B"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      fill="none"
                    />

                    {/* Expressive Eyes (Sclera + Iris + Catchlight) */}
                    <g>
                      <ellipse cx="-9" cy="-23" rx="4.3" ry="3.8" fill="#FFFFFF" />
                      <circle cx="-8.3" cy="-23" r="2.5" fill={style.eyeColor} />
                      <circle cx="-7.5" cy="-24" r="0.9" fill="#FFFFFF" />

                      <ellipse cx="9" cy="-23" rx="4.3" ry="3.8" fill="#FFFFFF" />
                      <circle cx="9.7" cy="-23" r="2.5" fill={style.eyeColor} />
                      <circle cx="10.5" cy="-24" r="0.9" fill="#FFFFFF" />
                    </g>

                    {/* Blinking Eyelids Overlay */}
                    <g ref={eyelidsRef} opacity="0">
                      <ellipse cx="-9" cy="-23" rx="4.7" ry="4.1" fill={style.skin} />
                      <path
                        d="M -13.5 -23 Q -9 -21.5 -4.5 -23"
                        stroke="#1E293B"
                        strokeWidth="1.5"
                        fill="none"
                      />
                      <ellipse cx="9" cy="-23" rx="4.7" ry="4.1" fill={style.skin} />
                      <path
                        d="M 4.5 -23 Q 9 -21.5 13.5 -23"
                        stroke="#1E293B"
                        strokeWidth="1.5"
                        fill="none"
                      />
                    </g>

                    {/* Yaqoot Signature Glasses */}
                    {style.hasGlasses && (
                      <g stroke="#CBD5E1" strokeWidth="1.5" fill="rgba(148,163,184,0.08)">
                        <rect x="-16.5" y="-28.5" width="14.5" height="10.5" rx="3" />
                        <rect x="2" y="-28.5" width="14.5" height="10.5" rx="3" />
                        <line x1="-2" y1="-23.5" x2="2" y2="-23.5" />
                      </g>
                    )}

                    {/* Nose */}
                    <path
                      d="M 0 -22 L 1.8 -14.5 L -1.5 -13.5"
                      stroke={style.skinShadow}
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />

                    {/* Mouth (Placed relative to head center: y ~ -6) */}
                    <g transform="translate(0, -24)">
                      <path
                        ref={mouthSmileRef}
                        d={mouthPath}
                        stroke="#7C3F2C"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <ellipse
                        ref={mouthOpenRef}
                        cx="0"
                        cy="18.5"
                        rx="4.2"
                        ry="2"
                        fill="#5D241C"
                        opacity="0"
                      />
                    </g>
                  </g>
                </g>

                {/* FRONT ARM: Shoulder at (19, -64), Elbow at (0, 34) */}
                <g transform="translate(19, -64)">
                  <g ref={frontShoulderRef}>
                    <path
                      d="M -7 -4 C -8 10 -7 24 -5 36 H 6 C 7 24 8 10 7 -4 Z"
                      fill={style.jacket}
                    />
                    <g transform="translate(0, 34)">
                      <g ref={frontElbowRef}>
                        <path
                          d="M -5 -2 C -6 12 -5 24 -4 34 H 5 C 6 24 6 12 5 -2 Z"
                          fill={style.jacket}
                        />
                        {/* Sculpted Hand with Thumb */}
                        <path
                          d="M -4 33 C -6 38 -5 44 0 45 C 5 45 7 39 5 33 Z"
                          fill={style.skin}
                        />
                        <path
                          d="M 4 35 C 7 35 8 38 6 40"
                          stroke={style.skinShadow}
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          fill="none"
                        />
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
