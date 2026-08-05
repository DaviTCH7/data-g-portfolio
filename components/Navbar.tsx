'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import LanguageSwitch from '@/components/LanguageSwitch';
import type { Dictionary, Locale } from '@/lib/types';

export default function Navbar({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const links: { href: string; label: string }[] = [
    { href: '#showreel', label: dict.nav.showreel },
    { href: '#work', label: dict.nav.work },
    { href: '#services', label: dict.nav.services },
    { href: '#process', label: dict.nav.process },
    { href: '#contact', label: dict.nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-black/70 backdrop-blur-xl border-b border-line' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link href={`/${lang}`} data-cursor-active className="group flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-rec-pulse rounded-full bg-gold" />
          </span>
          <span className="font-heading text-lg font-extrabold tracking-tightest text-ink">
            DATA<span className="text-gold">G</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-cursor-active
              className="text-sm font-medium text-mute transition-colors duration-300 hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitch current={lang} ariaLabel={dict.nav.langLabel} />
          <a
            href="#contact"
            data-cursor-active
            className="rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-black transition-transform duration-300 hover:scale-105"
          >
            {dict.nav.cta}
          </a>
        </div>

        <button
          onClick={() => setOpen(true)}
          aria-label={dict.nav.langLabel}
          className="flex items-center justify-center rounded-full border border-line p-2 text-ink lg:hidden"
        >
          <Menu size={20} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-2xl lg:hidden"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="ml-auto flex h-full w-[85%] max-w-sm flex-col justify-between border-l border-line bg-surface px-7 py-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-heading text-lg font-extrabold">
                    DATA<span className="text-gold">G</span>
                  </span>
                  <button
                    onClick={() => setOpen(false)}
                    aria-label="Close"
                    className="rounded-full border border-line p-2"
                  >
                    <X size={18} />
                  </button>
                </div>
                <nav className="mt-12 flex flex-col gap-6">
                  {links.map((l, i) => (
                    <motion.a
                      key={l.href}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 * i }}
                      className="font-heading text-2xl font-bold text-ink"
                    >
                      {l.label}
                    </motion.a>
                  ))}
                </nav>
              </div>
              <div className="flex flex-col gap-5">
                <LanguageSwitch current={lang} ariaLabel={dict.nav.langLabel} />
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-gold px-5 py-3 text-center text-sm font-bold text-black"
                >
                  {dict.nav.cta}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
