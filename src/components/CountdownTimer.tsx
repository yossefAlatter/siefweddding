'use client';

import { useRef, useEffect, useState } from 'react';
import { useTranslation } from '@/lib/TranslationProvider';

const EASTERN = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
function toEast(n: number) {
  return String(n).padStart(2, '0').replace(/\d/g, (d) => EASTERN[Number(d)]);
}
function fmt(n: number, isAr: boolean) {
  return isAr ? toEast(n) : String(n).padStart(2, '0');
}

const FLIP_STYLE = `
  .flip-con {
    width: 60px;
    height: 72px;
    position: relative;
    perspective: 800px;
    border-radius: 8px;
    box-shadow: 0 6px 20px rgba(0,0,0,0.25);
  }
  @media (min-width: 640px) {
    .flip-con { width: 90px; height: 106px; border-radius: 10px; }
  }
  @media (min-width: 768px) {
    .flip-con { width: 120px; height: 140px; border-radius: 12px; }
  }

  .flip-con .parent {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 50%;
    transform-origin: bottom;
    transform-style: preserve-3d;
    z-index: 1;
  }

  .flip-con .layer1,
  .flip-con .layer2,
  .flip-con .layer3,
  .flip-con .layer4 {
    position: absolute;
    left: 0;
    width: 100%;
    overflow: hidden;
    backface-visibility: hidden;
    transform-style: preserve-3d;
    background: #1c1c2e;
  }

  .flip-con .layer1 {
    height: 100%;
    border-radius: 0 0 10px 10px;
    transform: rotate3d(1, 0, 0, -180deg);
    z-index: 1;
  }
  .flip-con .layer2 {
    height: 100%;
    border-radius: 10px 10px 0 0;
    z-index: 1;
  }
  .flip-con .layer3 {
    height: 50%;
    border-radius: 10px 10px 0 0;
    z-index: auto;
  }
  .flip-con .layer4 {
    height: 50%;
    bottom: 0;
    border-radius: 0 0 10px 10px;
    background: #1a1a28;
    z-index: auto;
  }

  .flip-con .cover {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0.12) 100%);
    z-index: 10;
  }

  .flip-con .num {
    color: var(--cream);
    position: absolute;
    left: 50%;
    font-size: 3.5rem;
    font-weight: 700;
    line-height: 1;
    font-family: var(--font-serif);
  }
  @media (min-width: 640px) {
    .flip-con .num { font-size: 5rem; }
  }
  @media (min-width: 768px) {
    .flip-con .num { font-size: 7rem; }
  }

  .flip-con .layer1 .num {
    bottom: 100%;
    transform: translate(-50%, 50%);
  }
  .flip-con .layer2 .num {
    top: 100%;
    transform: translate(-50%, -50%);
  }
  .flip-con .layer3 .num {
    top: 100%;
    transform: translate(-50%, -50%);
  }
  .flip-con .layer4 .num {
    bottom: 100%;
    transform: translate(-50%, 50%);
  }

  .flip-con-ar .layer1 .num {
    transform: translate(-50%, 30%);
  }
  .flip-con-ar .layer2 .num {
    transform: translate(-50%, -70%);
  }
  .flip-con-ar .layer3 .num {
    transform: translate(-50%, -70%);
  }
  .flip-con-ar .layer4 .num {
    transform: translate(-50%, 30%);
  }
`;

function FlipDigit({ value, label, isAr }: { value: number; label: string; isAr: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef(value);
  const animatingRef = useRef(false);

  const buildDOM = (current: number, next: number) => {
    const container = containerRef.current;
    if (!container) return;

    const cur = fmt(current, isAr);
    const nxt = fmt(next, isAr);

    container.innerHTML = `
      <div class="parent">
        <div class="layer1"><div class="num">${nxt}</div></div>
        <div class="layer2"><div class="cover"></div><div class="num">${cur}</div></div>
      </div>
      <div class="layer3"><div class="cover"></div><div class="num">${nxt}</div></div>
      <div class="layer4"><div class="num">${cur}</div></div>
    `;
  };

  useEffect(() => {
    buildDOM(value, value);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (value === prevRef.current || animatingRef.current) return;
    if (!containerRef.current) return;

    animatingRef.current = true;
    const old = prevRef.current;
    prevRef.current = value;

    buildDOM(old, value);

    const parent = containerRef.current.querySelector('.parent') as HTMLElement;
    if (!parent) { animatingRef.current = false; return; }

    void parent.offsetHeight;

    parent.style.transition = 'transform 0.9s ease-in-out';
    parent.style.transform = 'rotate3d(1, 0, 0, -180deg)';

    setTimeout(() => {
      buildDOM(value, value);
      const p = containerRef.current?.querySelector('.parent') as HTMLElement;
      if (p) {
        p.style.transition = 'none';
        p.style.transform = 'rotate3d(1, 0, 0, 0deg)';
      }
      animatingRef.current = false;
    }, 920);
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex flex-col items-center gap-1 sm:gap-3">
      <div ref={containerRef} className={`flip-con${isAr ? ' flip-con-ar' : ''}`} />
      <span className="font-serif text-[10px] sm:text-sm text-[var(--slate-light)] tracking-[0.15em] sm:tracking-[0.2em] uppercase">
        {label}
      </span>
    </div>
  );
}

function calculateTimeLeft() {
  const target = new Date('2026-11-19T00:00:00').getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  };
}

export default function CountdownTimer() {
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [time, setTime] = useState(calculateTimeLeft);
  const { t, locale } = useTranslation();
  const isAr = locale === 'ar';

  useEffect(() => {
    timerRef.current = setInterval(() => setTime(calculateTimeLeft()), 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const units = [
    { label: t('countdown.days'), value: time.days },
    { label: t('countdown.hours'), value: time.hours },
    { label: t('countdown.minutes'), value: time.minutes },
    { label: t('countdown.seconds'), value: time.seconds },
  ];

  return (
    <div className="mt-8 sm:mt-12">
      <div className="max-w-4xl mx-auto text-center">
        <style>{FLIP_STYLE}</style>
        <p className="write-reveal font-serif text-xs sm:text-sm md:text-base text-[var(--slate-light)] tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-2 sm:mb-3">
          {t('countdown.subtitle')}
        </p>
        <h2 className="section-title font-script text-3xl sm:text-4xl md:text-5xl text-[var(--accent)] mb-8 sm:mb-12">
          {t('countdown.title')}
        </h2>
        <div className="flex justify-center items-center gap-2 sm:gap-4 md:gap-8">
          {units.map((unit) => (
            <div key={unit.label} className="countdown-unit">
              <FlipDigit value={unit.value} label={unit.label} isAr={isAr} />
            </div>
          ))}
        </div>
        <div className="divider-draw mt-8 sm:mt-12 w-full max-w-md mx-auto h-px bg-gradient-to-r from-transparent via-[var(--accent)]/50 to-transparent origin-center" />
      </div>
    </div>
  );
}
