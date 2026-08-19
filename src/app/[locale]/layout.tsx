import type { Metadata } from 'next';
import { isRtl, type Locale } from '@/lib/i18n';
import { I18nProvider } from '@/lib/TranslationProvider';
import LanguageSwitcher from '@/components/LanguageSwitcher';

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
    <html lang={l} dir={rtl ? 'rtl' : 'ltr'} className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {rtl && (
          <link
            href="https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&display=swap"
            rel="stylesheet"
          />
        )}
      </head>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <I18nProvider initialLocale={l}>
          <LanguageSwitcher />
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
