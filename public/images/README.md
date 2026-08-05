# Image assets expected here

/public/images/hero-poster.jpg              → poster frame shown before hero-ambient.mp4 loads
/public/images/showreel-poster.jpg          → the clickable thumbnail/facade for the Showreel player
/public/images/portfolio/firefly.jpg
/public/images/portfolio/wax-wire.jpg
/public/images/portfolio/old-tbilisi.jpg
/public/images/portfolio/nocturne.jpg
/public/images/portfolio/launch-day.jpg
/public/images/portfolio/after-hours.jpg    → one static thumbnail per portfolio item (matches the `thumb` path in dictionaries/en.ts and dictionaries/ka.ts)

Recommended: export stills at 1200×1500 (4:5), JPEG quality ~75, so the
portfolio grid cards fill their aspect-ratio boxes without layout shift.

To swap in a different project, add its image + preview clip here, then add
a matching entry to the `items` array in both dictionaries/en.ts and dictionaries/ka.ts.
