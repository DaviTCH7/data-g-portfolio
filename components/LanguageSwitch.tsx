'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import type { Locale } from '@/lib/types';

const LOCALES: Locale[] = ['en', 'ka'];
const LABELS: Record<Locale, string> = { en: 'EN', ka: 'KA' };

export default function LanguageSwitch({ current, ariaLabel }: { current: Locale; ariaLabel: string }) {
  const pathname = usePathname() ?? '/';
  const rest = pathname.split('/').slice(2).join('/');

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="relative flex items-center rounded-full border border-line bg-white/[0.03] p-1 text-xs font-semibold tracking-wide"
    >
      {LOCALES.map((locale) => {
        const isActive = locale === current;
        const href = `/${locale}${rest ? `/${rest}` : ''}`;
        return (
          <Link
            key={locale}
            href={href}
            data-cursor-active
            aria-current={isActive ? 'true' : undefined}
            className={`relative z-10 rounded-full px-3 py-1.5 transition-colors duration-300 ${
              isActive ? 'text-black' : 'text-mute hover:text-ink'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="lang-pill"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full bg-gold"
                aria-hidden="true"
              />
            )}
            {LABELS[locale]}
          </Link>
        );
      })}
    </div>
  );
}
