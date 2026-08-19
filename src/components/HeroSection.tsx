'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useTranslation } from '@/lib/TranslationProvider';
import NameCanvas from './NameCanvas';
import HeartCountdown from './HeartCountdown';

function FloatingPetal({ delay, x, y, scale }: { delay: number; x: number; y: number; scale: number }) {
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      y: `+=${15 + Math.random() * 10}`,
      x: `+=${Math.random() * 8 - 4}`,
      rotation: 10 + Math.random() * 20,
      duration: 3 + Math.random() * 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay,
    });
  }, [delay]);

  return (
    <g ref={ref} transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path d="M0 0 Q8 -15 0 -30 Q-8 -15 0 0" fill="none" stroke="#B76E79" strokeWidth="0.8" opacity="0.4" />
    </g>
  );
}

export default function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden px-4 safe-area-top">
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <FloatingPetal delay={0} x={100} y={150} scale={0.8} />
        <FloatingPetal delay={0.3} x={200} y={80} scale={0.6} />
        <FloatingPetal delay={0.6} x={950} y={120} scale={0.7} />
        <FloatingPetal delay={0.9} x={1050} y={200} scale={0.9} />
        <FloatingPetal delay={1.2} x={150} y={600} scale={0.5} />
        <FloatingPetal delay={1.5} x={1000} y={550} scale={0.6} />
        <FloatingPetal delay={0.4} x={350} y={100} scale={0.4} />
        <FloatingPetal delay={0.8} x={850} y={90} scale={0.5} />
      </svg>

      <div className="relative z-10 text-center w-full flex flex-col items-center">
        <NameCanvas />

        <div className="divider-draw w-24 sm:w-32 md:w-40 h-px bg-[var(--accent)] mx-auto my-4 sm:my-6 md:my-8 origin-center" />

        <p className="write-reveal font-serif text-base sm:text-xl md:text-2xl text-[var(--slate-light)] tracking-[0.2em] sm:tracking-[0.3em] uppercase">
          {t('hero.subtitle')}
        </p>

        <p className="write-reveal font-body text-base sm:text-lg md:text-xl text-[var(--accent)] mt-3 sm:mt-4 tracking-widest">
          {t('hero.date')}
        </p>

        <HeartCountdown />
      </div>

      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B76E79" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
