'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useTranslation } from '@/lib/TranslationProvider';

export default function SplashScreen({ onEnter }: { onEnter: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      const paths = document.querySelectorAll<SVGPathElement>('.draw-path');
      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });

      tl.to('.draw-path', {
        strokeDashoffset: 0,
        duration: 2.5,
        stagger: 0.15,
        ease: 'power2.inOut',
      })
        .to('.splash-title', { opacity: 1, y: 0, duration: 1 }, '-=1.5')
        .to('.splash-subtitle', { opacity: 1, y: 0, duration: 0.8 }, '-=0.8')
        .to('.enter-btn', { opacity: 1, scale: 1, duration: 0.6 }, '-=0.3');
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleEnter = () => {
    if (isAnimating) return;
    setIsAnimating(true);

    const tl = gsap.timeline({ onComplete: onEnter });
    tl.to('.splash-content', { opacity: 0, y: -30, duration: 0.5, ease: 'power2.in' })
      .to(containerRef.current, { opacity: 0, scale: 1.05, duration: 0.8, ease: 'power2.inOut' }, '-=0.2');
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--background)]"
    >
      <div className="splash-content flex flex-col items-center gap-6 sm:gap-8 px-6 max-w-lg">
        <svg
          viewBox="0 0 400 300"
          className="w-64 h-48 sm:w-80 sm:h-60 md:w-[400px] md:h-[300px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path className="draw-path" d="M80 250 Q100 200 130 180 Q150 165 160 140 Q165 120 155 100 Q148 85 135 80" stroke="#B76E79" strokeWidth="2" strokeLinecap="round" />
          <path className="draw-path" d="M130 180 Q110 165 105 145 Q115 155 130 180" stroke="#B76E79" strokeWidth="1.5" strokeLinecap="round" />
          <path className="draw-path" d="M155 145 Q135 135 125 115 Q140 130 155 145" stroke="#B76E79" strokeWidth="1.5" strokeLinecap="round" />
          <path className="draw-path" d="M320 250 Q300 200 270 180 Q250 165 240 140 Q235 120 245 100 Q252 85 265 80" stroke="#B76E79" strokeWidth="2" strokeLinecap="round" />
          <path className="draw-path" d="M270 180 Q290 165 295 145 Q285 155 270 180" stroke="#B76E79" strokeWidth="1.5" strokeLinecap="round" />
          <path className="draw-path" d="M245 145 Q265 135 275 115 Q260 130 245 145" stroke="#B76E79" strokeWidth="1.5" strokeLinecap="round" />
          <path className="draw-path" d="M200 160 Q185 140 190 120 Q200 130 200 160" stroke="#B76E79" strokeWidth="1.5" strokeLinecap="round" />
          <path className="draw-path" d="M200 160 Q215 140 210 120 Q200 130 200 160" stroke="#B76E79" strokeWidth="1.5" strokeLinecap="round" />
          <path className="draw-path" d="M200 160 Q175 155 165 140 Q185 150 200 160" stroke="#B76E79" strokeWidth="1.5" strokeLinecap="round" />
          <path className="draw-path" d="M200 160 Q225 155 235 140 Q215 150 200 160" stroke="#B76E79" strokeWidth="1.5" strokeLinecap="round" />
          <path className="draw-path" d="M200 160 Q195 135 200 115 Q205 135 200 160" stroke="#B76E79" strokeWidth="1.5" strokeLinecap="round" />
          <circle className="draw-path" cx="200" cy="160" r="4" stroke="#B76E79" strokeWidth="1.5" />
          <path className="draw-path" d="M200 165 Q200 200 200 250" stroke="#B76E79" strokeWidth="2" strokeLinecap="round" />
          <path className="draw-path" d="M200 210 Q180 195 175 180 Q185 195 200 210" stroke="#B76E79" strokeWidth="1.5" strokeLinecap="round" />
          <path className="draw-path" d="M200 210 Q220 195 225 180 Q215 195 200 210" stroke="#B76E79" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        <h1 className="splash-title font-script text-4xl sm:text-5xl md:text-7xl text-[var(--accent)] opacity-0 translate-y-4 text-center leading-tight">
          {t('splash.title')}
        </h1>

        <p className="splash-subtitle font-body text-base sm:text-lg md:text-xl text-[var(--slate-light)] opacity-0 translate-y-4 tracking-widest uppercase text-center">
          {t('splash.subtitle')}
        </p>

        <button
          onClick={handleEnter}
          className="enter-btn glow-btn mt-2 sm:mt-4 px-8 sm:px-10 py-3 sm:py-4 border-2 border-[var(--accent)] text-[var(--accent)] font-serif text-base sm:text-lg tracking-widest uppercase opacity-0 scale-90 hover:bg-[var(--accent)] hover:text-white active:scale-95 transition-all duration-300 cursor-pointer rounded-sm"
        >
          {t('splash.enter')}
        </button>
      </div>
    </div>
  );
}
