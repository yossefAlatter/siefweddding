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

function heartPath(w: number, h: number): string {
  const n = 60;
  const scX = w / 36;
  const scY = h / 32;
  const cx = w / 2;
  const cy = h * 0.46;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * 2 * Math.PI;
    const x = cx + 16 * Math.pow(Math.sin(t), 3) * scX;
    const y = cy - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * scY;
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ') + 'Z';
}

function HeartDigit({ value, label, isAr, size }: { value: number; label: string; isAr: boolean; size: { w: number; h: number } }) {
  const prevValue = useRef(value);
  const [display, setDisplay] = useState(value);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (value !== prevValue.current) {
      setFlash(true);
      const t = setTimeout(() => {
        setDisplay(value);
        setFlash(false);
      }, 200);
      prevValue.current = value;
      return () => clearTimeout(t);
    }
  }, [value]);

  const d = heartPath(size.w, size.h);
  const text = fmt(display, isAr);

  return (
    <div className="flex flex-col items-center gap-1 sm:gap-3">
      <div className="relative" style={{ width: size.w, height: size.h }}>
        <svg viewBox={`0 0 ${size.w} ${size.h}`} className="absolute inset-0 w-full h-full">
          <defs>
            <linearGradient id={`hg-${label}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#D4A0A6" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#B76E79" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <path d={d} fill="none" stroke="#B76E79" strokeWidth="2" opacity="0.5" />
          <path d={d} fill={`url(#hg-${label})`} opacity="0.08" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-serif font-bold transition-all duration-200"
            style={{
              fontSize: size.w * 0.38,
              color: '#B76E79',
              transform: flash ? 'scale(1.15)' : 'scale(1)',
              opacity: flash ? 0.4 : 1,
              lineHeight: 1,
            }}
          >
            {text}
          </span>
        </div>
      </div>
      <span className="font-serif text-[10px] sm:text-sm text-[var(--accent)] tracking-[0.15em] sm:tracking-[0.2em] uppercase">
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

export default function HeartCountdown() {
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
        <p className="write-reveal font-serif text-xs sm:text-sm md:text-base text-[var(--slate-light)] tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-2 sm:mb-3">
          {t('countdown.subtitle')}
        </p>
        <h2 className="section-title font-script text-3xl sm:text-4xl md:text-5xl text-[var(--accent)] mb-8 sm:mb-12">
          {t('countdown.title')}
        </h2>
        <div className="flex justify-center items-center gap-3 sm:gap-6 md:gap-10">
          {units.map((unit) => (
            <div key={unit.label} className="countdown-unit">
              <HeartDigit
                value={unit.value}
                label={unit.label}
                isAr={isAr}
                size={{ w: 80, h: 88 }}
              />
            </div>
          ))}
        </div>
        <div className="divider-draw mt-8 sm:mt-12 w-full max-w-md mx-auto h-px bg-gradient-to-r from-transparent via-[var(--accent)]/50 to-transparent origin-center" />
      </div>
    </div>
  );
}
