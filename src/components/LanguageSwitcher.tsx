'use client';

import { useTranslation } from '@/lib/TranslationProvider';
import { locales, type Locale } from '@/lib/i18n';
import { Languages } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && menuRef.current) {
      gsap.fromTo(
        menuRef.current,
        { opacity: 0, y: -8, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.2, ease: 'power2.out' }
      );
    }
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="fixed top-4 right-4 z-40" dir="ltr">
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-white/70 backdrop-blur-sm border border-[var(--accent)]/20 text-[var(--accent)] hover:bg-white hover:shadow-md transition-all duration-300 cursor-pointer"
          aria-label="Switch language"
        >
          <Languages className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {isOpen && (
          <div
            ref={menuRef}
            className="absolute top-12 right-0 bg-white/90 backdrop-blur-sm border border-[var(--accent)]/15 rounded-lg shadow-xl overflow-hidden min-w-[140px]"
          >
            {locales.map((l: Locale) => (
              <button
                key={l}
                onClick={() => {
                  setLocale(l);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-3 text-left font-body text-sm flex items-center gap-3 transition-colors cursor-pointer ${
                  locale === l
                    ? 'bg-[var(--accent)]/10 text-[var(--accent)] font-semibold'
                    : 'text-[var(--slate)] hover:bg-[var(--cream-dark)]'
                }`}
              >
                <span className="text-base">{l === 'ar' ? '🇪🇬' : '🇬🇧'}</span>
                {t(`lang.${l}`)}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
