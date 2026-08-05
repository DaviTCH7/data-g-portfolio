'use client';

import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Dictionary, PortfolioItem } from '@/lib/types';

type FilterKey = 'all' | PortfolioItem['category'];

function ProjectCard({ item, viewLabel }: { item: PortfolioItem; viewLabel: string }) {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleEnter = () => {
    setHovered(true);
    videoRef.current?.play().catch(() => {});
  };
  const handleLeave = () => {
    setHovered(false);
    videoRef.current?.pause();
    if (videoRef.current) videoRef.current.currentTime = 0;
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onTouchStart={handleEnter}
      data-cursor-active
      className="group relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-xl border border-line bg-surface"
    >
      <img
        src={item.thumb}
        alt=""
        loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
          hovered ? 'opacity-0' : 'opacity-100'
        }`}
      />
      {/* Preview clip only mounts video element on hover intent for lazy loading */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={item.preview} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

      <span className="frame-corner left-3 top-3 border-l border-t opacity-0 group-hover:opacity-100" />
      <span className="frame-corner right-3 top-3 border-r border-t opacity-0 group-hover:opacity-100" />
      <span className="frame-corner bottom-3 left-3 border-b border-l opacity-0 group-hover:opacity-100" />
      <span className="frame-corner bottom-3 right-3 border-b border-r opacity-0 group-hover:opacity-100" />

      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="font-mono text-[10px] uppercase tracking-widest text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {viewLabel}
        </p>
        <h3 className="font-heading text-xl font-bold text-ink">{item.title}</h3>
        <p className="mt-1 text-xs text-mute">
          {item.client} — {item.year}
        </p>
      </div>
    </motion.article>
  );
}

export default function PortfolioGrid({ dict }: { dict: Dictionary }) {
  const [filter, setFilter] = useState<FilterKey>('all');

  const tabs: { key: FilterKey; label: string }[] = [
    { key: 'all', label: dict.portfolio.filters.all },
    { key: 'commercials', label: dict.portfolio.filters.commercials },
    { key: 'music', label: dict.portfolio.filters.music },
    { key: 'films', label: dict.portfolio.filters.films },
    { key: 'reels', label: dict.portfolio.filters.reels },
  ];

  const filtered = useMemo(
    () => dict.portfolio.items.filter((i) => filter === 'all' || i.category === filter),
    [dict.portfolio.items, filter]
  );

  return (
    <section id="work" className="relative w-full bg-black py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center"
        >
          <p className="mb-3 font-mono text-[11px] uppercase tracking-widest2 text-gold">
            {dict.portfolio.eyebrow}
          </p>
          <h2 className="font-heading text-4xl font-extrabold uppercase tracking-tightest md:text-5xl">
            {dict.portfolio.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-balance text-sm text-mute md:text-base">
            {dict.portfolio.subtitle}
          </p>
        </motion.div>

        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              data-cursor-active
              aria-pressed={filter === tab.key}
              className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors duration-300 ${
                filter === tab.key
                  ? 'border-gold bg-gold text-black'
                  : 'border-line text-mute hover:border-gold/50 hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <ProjectCard key={item.id} item={item} viewLabel={dict.portfolio.viewProject} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
