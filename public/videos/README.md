# Video assets expected here

This project ships with no real footage — drop your exports in with these exact
filenames and every component will pick them up automatically.

/public/videos/hero-ambient.mp4      → silent looping background for the Hero section (10–20s, compressed, no audio track)
/public/videos/showreel.mp4          → the inline showreel player (muted-autoplay friendly, H.264)
/public/videos/showreel-hd.mp4       → higher-bitrate version served in the fullscreen lightbox
/public/videos/previews/*.mp4        → one short looping clip per portfolio item, named to match each item's `preview` path in dictionaries/en.ts and dictionaries/ka.ts

## Performance notes
- Keep hero-ambient.mp4 under ~4–6MB (1080p, CRF 28–32, no audio) — it autoplays on first paint.
- Portfolio preview clips are lazy: the `<video>` element only starts loading/playing on hover or touch, so they don't cost anything until a visitor actually looks at that card.
- Prefer H.264 .mp4 for broadest compatibility; add a .webm alt source if you want smaller files on supporting browsers.
