import type { Metadata } from 'next';
import { Syne, Space_Grotesk, JetBrains_Mono, Noto_Sans_Georgian } from 'next/font/google';
import '@/app/globals.css';
import { getDictionary } from '@/lib/dictionaries';
import { locales, isValidLocale, defaultLocale } from '@/lib/dictionaries';
import type { Locale } from '@/lib/types';
import CinematicCursor from '@/components/CinematicCursor';

const syne = Syne({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const grotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-grotesk',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const georgian = Noto_Sans_Georgian({
  subsets: ['georgian'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-georgian',
  display: 'swap',
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  const lang = isValidLocale(params.lang) ? params.lang : defaultLocale;
  const dict = await getDictionary(lang as Locale);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    metadataBase: new URL('https://datag.example.com'),
    alternates: {
      languages: { en: '/en', ka: '/ka' },
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      type: 'website',
    },
  };
}

export default function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  const lang = isValidLocale(params.lang) ? params.lang : defaultLocale;

  return (
    <html lang={lang} className={`${syne.variable} ${grotesk.variable} ${mono.variable} ${georgian.variable}`}>
      <body className="bg-base font-body text-ink antialiased overflow-x-hidden selection:bg-gold selection:text-black">
        <div className="grain-overlay bg-grain" aria-hidden="true" />
        <CinematicCursor />
        {children}
      </body>
    </html>
  );
}
