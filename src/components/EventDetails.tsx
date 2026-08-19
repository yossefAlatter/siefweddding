'use client';

import { MapPin, Clock, Calendar } from 'lucide-react';
import { useTranslation } from '@/lib/TranslationProvider';

const MAPS_URL = 'https://maps.google.com/maps/place//data=!4m2!3m1!1s0x14f5db80cd16bf21:0xedbaf0c93d9e9d55?entry=s&sa=X&hl=ar';

export default function EventDetails() {
  const { t } = useTranslation();

  const cards = [
    { icon: Calendar, label: t('event.dateLabel'), value: t('event.dateValue') },
    { icon: Clock, label: t('event.timeLabel'), value: t('event.timeValue') },
  ];

  return (
    <section className="py-14 sm:py-20 md:py-32 px-4 bg-[var(--cream-dark)]/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <p className="section-title font-script text-3xl sm:text-4xl md:text-5xl text-[var(--accent)]">
            {t('event.title')}
          </p>
          <p className="write-reveal font-body text-[var(--slate-light)] mt-2 sm:mt-3 text-base sm:text-lg">
            {t('event.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {cards.map((card) => (
            <div key={card.label} className="card-reveal bg-white/60 backdrop-blur-sm border border-[var(--accent)]/15 rounded-lg p-6 sm:p-8 text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-3 sm:mb-4 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-light)] flex items-center justify-center">
                <card.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h3 className="font-serif text-base sm:text-lg font-semibold text-[var(--slate)] mb-1 sm:mb-2">{card.label}</h3>
              <p className="font-body text-sm sm:text-[var(--slate-light)]">{card.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 card-reveal bg-white/60 backdrop-blur-sm border border-[var(--accent)]/15 rounded-lg overflow-hidden">
          <div className="p-4 sm:p-6 text-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 sm:mb-3 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-light)] flex items-center justify-center">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <h3 className="font-serif text-base sm:text-lg font-semibold text-[var(--slate)] mb-1">{t('event.venueLabel')}</h3>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-serif text-[var(--accent)] hover:text-[var(--accent-dark)] transition-colors underline underline-offset-2 decoration-[var(--accent)]/30 hover:decoration-[var(--accent)]"
            >
              <MapPin className="w-3.5 h-3.5" />
              {t('event.viewOnMap')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
