'use client';

import { motion } from 'framer-motion';
import type { Dictionary } from '@/lib/types';

export default function Process({ dict }: { dict: Dictionary }) {
  return (
    <section id="process" className="relative w-full bg-black py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 font-mono text-[11px] uppercase tracking-widest2 text-gold">
            {dict.process.eyebrow}
          </p>
          <h2 className="font-heading text-4xl font-extrabold uppercase tracking-tightest md:text-5xl">
            {dict.process.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-balance text-sm text-mute md:text-base">
            {dict.process.subtitle}
          </p>
        </motion.div>

        <div className="relative grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-line md:block" aria-hidden="true" />
          {dict.process.steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative flex flex-col"
            >
              <div className="relative z-10 mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-surface font-mono text-sm text-gold">
                {step.number}
              </div>
              <h3 className="font-heading text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
