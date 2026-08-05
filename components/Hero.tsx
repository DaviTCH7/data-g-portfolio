'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Play } from 'lucide-react';
import Timecode from '@/components/Timecode';
import type { Dictionary } from '@/lib/types';

export default function Hero({ dict }: { dict: Dictionary }) {
  return (
    <section className="relative flex h-[100svh] min-h-[560px] w-full items-center justify-center overflow-hidden bg-black">
      {/* Ambient looping background video — swap src with a real reel export */}
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-70"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster="/images/hero-poster.jpg"
      >
        <source src="/videos/hero-ambient.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90" />
      <div className="absolute inset-0 bg-black/20" />

      {/* Signature cinematic letterbox bars */}
      <motion.div
        initial={{ height: '0%' }}
        animate={{ height: '10%' }}
        transition={{ duration: 1.1, ease: [0.83, 0, 0.17, 1], delay: 0.2 }}
        className="absolute inset-x-0 top-0 z-20 bg-black"
      />
      <motion.div
        initial={{ height: '0%' }}
        animate={{ height: '10%' }}
        transition={{ duration: 1.1, ease: [0.83, 0, 0.17, 1], delay: 0.2 }}
        className="absolute inset-x-0 bottom-0 z-20 bg-black"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="mb-6 font-mono text-[11px] uppercase tracking-widest2 text-gold"
        >
          {dict.hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-balance font-heading text-[13vw] font-extrabold uppercase leading-[0.95] tracking-tightest text-ink sm:text-6xl md:text-7xl lg:text-8xl"
        >
          DATA<span className="text-gold">G</span>
          <span className="mt-2 block text-[6.5vw] sm:text-3xl md:text-4xl lg:text-5xl">
            {dict.hero.headline}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.7 }}
          className="mt-6 max-w-xl text-balance font-body text-sm text-mute sm:text-base md:text-lg"
        >
          {dict.hero.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.7 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#showreel"
            data-cursor-active
            className="group flex items-center gap-3 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-black transition-transform duration-300 hover:scale-105"
          >
            <Play size={16} className="fill-black" />
            {dict.hero.watchShowreel}
          </a>
          <a
            href="#contact"
            data-cursor-active
            className="rounded-full border border-line px-7 py-3.5 text-sm font-bold text-ink transition-colors duration-300 hover:border-gold hover:text-gold"
          >
            {dict.hero.getInTouch}
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-[13%] left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest2 text-mute">
          {dict.hero.scrollHint}
        </span>
        <ArrowDown size={14} className="animate-bounce text-mute" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-[13%] right-6 z-10 hidden sm:block md:right-10"
      >
        <Timecode recLabel="REC" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-[13%] left-6 z-10 hidden font-mono text-[10px] uppercase tracking-widest text-mute sm:block md:left-10"
      >
        {dict.hero.location}
      </motion.p>
    </section>
  );
}
