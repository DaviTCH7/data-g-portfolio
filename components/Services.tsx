'use client';

import { motion } from 'framer-motion';
import { Camera, Clapperboard, Palette } from 'lucide-react';
import type { Dictionary } from '@/lib/types';

const icons = [Camera, Clapperboard, Palette];

export default function Services({ dict }: { dict: Dictionary }) {
  return (
    <section id="services" className="relative w-full bg-black py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 font-mono text-[11px] uppercase tracking-widest2 text-gold">
            {dict.services.eyebrow}
          </p>
          <h2 className="font-heading text-4xl font-extrabold uppercase tracking-tightest md:text-5xl">
            {dict.services.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-balance text-sm text-mute md:text-base">
            {dict.services.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {dict.services.items.map((service, i) => {
            const Icon = icons[i] ?? Camera;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="group relative overflow-hidden rounded-2xl border border-line bg-white/[0.03] p-8 backdrop-blur-sm transition-colors duration-500 hover:border-gold/40"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/0 blur-3xl transition-colors duration-700 group-hover:bg-gold/10" />
                <Icon size={28} className="mb-6 text-gold" strokeWidth={1.5} />
                <h3 className="font-heading text-xl font-bold text-ink">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{service.description}</p>
                <ul className="mt-6 flex flex-col gap-2 border-t border-line pt-5">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-xs text-mute">
                      <span className="h-1 w-1 rounded-full bg-gold" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
