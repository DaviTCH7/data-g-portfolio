'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import type { Dictionary } from '@/lib/types';

export default function Showreel({ dict }: { dict: Dictionary }) {
  const [facadeLifted, setFacadeLifted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [lightbox, setLightbox] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lightboxVideoRef = useRef<HTMLVideoElement>(null);

  const startPlayback = () => {
    setFacadeLifted(true);
    setPlaying(true);
    requestAnimationFrame(() => videoRef.current?.play());
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !muted;
    setMuted(!muted);
  };

  const openLightbox = () => {
    videoRef.current?.pause();
    setLightbox(true);
    requestAnimationFrame(() => lightboxVideoRef.current?.play());
  };

  return (
    <section id="showreel" className="relative w-full bg-black py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 font-mono text-[11px] uppercase tracking-widest2 text-gold">
            {dict.showreel.eyebrow}
          </p>
          <h2 className="font-heading text-4xl font-extrabold uppercase tracking-tightest md:text-5xl">
            {dict.showreel.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-balance text-sm text-mute md:text-base">
            {dict.showreel.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-line bg-surface"
        >
          {!facadeLifted ? (
            <button
              onClick={startPlayback}
              data-cursor-active
              aria-label={dict.showreel.play}
              className="absolute inset-0 flex h-full w-full items-center justify-center"
            >
              {/* Facade: static poster only, real video file loads on click */}
              <img
                src="/images/showreel-poster.jpg"
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-80 transition-opacity duration-500 group-hover:opacity-95"
              />
              <div className="absolute inset-0 bg-black/40" />
              <span className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-gold/60 bg-black/50 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                <Play size={26} className="ml-1 fill-gold text-gold" />
              </span>
            </button>
          ) : (
            <>
              <video
                ref={videoRef}
                className="h-full w-full object-cover"
                muted={muted}
                loop
                playsInline
                onClick={togglePlay}
              >
                <source src="/videos/showreel.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 to-transparent px-5 py-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    aria-label={playing ? dict.showreel.pause : dict.showreel.play}
                    className="rounded-full border border-line bg-black/40 p-2.5 text-ink hover:border-gold hover:text-gold"
                  >
                    {playing ? <Pause size={16} /> : <Play size={16} />}
                  </button>
                  <button
                    onClick={toggleMute}
                    aria-label={muted ? dict.showreel.unmute : dict.showreel.mute}
                    className="rounded-full border border-line bg-black/40 p-2.5 text-ink hover:border-gold hover:text-gold"
                  >
                    {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  </button>
                </div>
                <button
                  onClick={openLightbox}
                  aria-label={dict.showreel.fullscreen}
                  className="rounded-full border border-line bg-black/40 p-2.5 text-ink hover:border-gold hover:text-gold"
                >
                  <Maximize2 size={16} />
                </button>
              </div>
            </>
          )}

          {/* Corner viewfinder brackets — signature framing device */}
          <span className="frame-corner left-4 top-4 border-l border-t opacity-0 group-hover:opacity-100" />
          <span className="frame-corner right-4 top-4 border-r border-t opacity-0 group-hover:opacity-100" />
          <span className="frame-corner bottom-4 left-4 border-b border-l opacity-0 group-hover:opacity-100" />
          <span className="frame-corner bottom-4 right-4 border-b border-r opacity-0 group-hover:opacity-100" />
        </motion.div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md md:p-10"
          >
            <button
              onClick={() => setLightbox(false)}
              aria-label="Close"
              className="absolute right-5 top-5 rounded-full border border-line p-2.5 text-ink hover:border-gold hover:text-gold"
            >
              <X size={20} />
            </button>
            <motion.video
              ref={lightboxVideoRef}
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="max-h-full w-full max-w-6xl rounded-lg"
              controls
              playsInline
            >
              <source src="/videos/showreel-hd.mp4" type="video/mp4" />
            </motion.video>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
