import type { Metadata } from 'next';
import { Pinyon_Script, Great_Vibes, Playfair_Display, Cormorant_Garamond, Aref_Ruqaa } from 'next/font/google';
import { isRtl, type Locale } from '@/lib/i18n';
import { I18nProvider } from '@/lib/TranslationProvider';
import LanguageSwitcher from '@/components/LanguageSwitcher';

const pinyonScript = Pinyon_Script({ subsets: ['latin'], weight: '400', variable: '--font-pinyon', display: 'swap' });
const greatVibes = Great_Vibes({ subsets: ['latin'], weight: '400', variable: '--font-great-vibes', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-playfair', display: 'swap' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-cormorant', display: 'swap' });
const arefRuqaa = Aref_Ruqaa({ subsets: ['arabic'], weight: ['400', '700'], variable: '--font-aref', display: 'swap' });

export const metadata: Metadata = {
  title: 'Seif & Menna | Wedding Invitation',
  description: 'You are cordially invited to celebrate the wedding of Seif & Menna on November 20, 2026',
};

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const l = (locale === 'ar' ? 'ar' : 'en') as Locale;
  const rtl = isRtl(l);

  return (
    <html lang={l} dir={rtl ? 'rtl' : 'ltr'} className={`h-full antialiased ${pinyonScript.variable} ${greatVibes.variable} ${playfair.variable} ${cormorant.variable} ${arefRuqaa.variable}`}>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <I18nProvider initialLocale={l}>
          <LanguageSwitcher />
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
