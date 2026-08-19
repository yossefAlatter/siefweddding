'use client';

import { useTranslation } from '@/lib/TranslationProvider';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="py-8 sm:py-12 px-4 text-center border-t border-[var(--accent)]/10">
      <div className="max-w-2xl mx-auto">
        <p className="section-title font-script text-2xl sm:text-3xl text-[var(--accent)] mb-2">{t('footer.coupleNames')}</p>
        <p className="write-reveal font-body text-xs sm:text-sm text-[var(--slate-light)] tracking-widest">
          {t('hero.date')}
        </p>
        <div className="divider-draw mt-4 sm:mt-6 w-12 sm:w-16 h-px bg-[var(--accent)]/30 mx-auto origin-center" />
        <p className="write-reveal font-body text-[10px] sm:text-xs text-[var(--slate-light)]/60">
          {t('footer.madeWith')}
        </p>
      </div>
    </footer>
  );
}
