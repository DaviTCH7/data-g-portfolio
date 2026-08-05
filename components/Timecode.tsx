'use client';

import { useEffect, useState } from 'react';

function format(elapsedMs: number): string {
  const totalFrames = Math.floor(elapsedMs / (1000 / 24));
  const frames = totalFrames % 24;
  const totalSeconds = Math.floor(totalFrames / 24);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const hours = Math.floor(totalMinutes / 60);
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

export default function Timecode({ recLabel }: { recLabel: string }) {
  const [display, setDisplay] = useState('00:00:00:00');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    if (reduced) {
      setDisplay('00:00:12:04');
      return;
    }
    let raf: number;
    const tick = (now: number) => {
      setDisplay(format(now - start));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="flex items-center gap-2 font-mono text-xs text-mute" role="status" aria-label={recLabel}>
      <span className="h-1.5 w-1.5 rounded-full bg-gold animate-rec-pulse" />
      <span className="tracking-widest text-gold/90">{recLabel}</span>
      <span className="tabular-nums tracking-wider">{display}</span>
    </div>
  );
}
