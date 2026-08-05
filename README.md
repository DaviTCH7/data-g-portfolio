# Data G — Cinematic Videographer Portfolio

A production-ready, bilingual (English / Georgian) portfolio landing page for
videographer **Data G**, built with Next.js 14 App Router, Tailwind CSS, and
Framer Motion.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you'll be redirected to `/en` or `/ka` based on
your browser's language, or the `NEXT_LOCALE` cookie once you've switched once.

## Before you deploy

The site renders correctly with no media at all (it degrades gracefully to
solid black frames), but it's built to be finished with real footage:

1. **Add video/image assets** — see `public/videos/README.md` and
   `public/images/README.md` for the exact filenames each component expects.
2. **Wire the contact form** — `app/api/contact/route.ts` currently just logs
   the submission. Point it at Resend, SendGrid, a CRM webhook, or your inbox
   of choice.
3. **Update social links** — `components/Footer.tsx` already points at the
   real Data G channels (Facebook, YouTube, Instagram); update if they change.
4. **Set the production domain** — `metadataBase` in `app/[lang]/layout.tsx`
   is a placeholder; replace with the real domain before deploying.

## Project structure

```
app/
  [lang]/
    layout.tsx      → root layout: fonts, <html lang>, metadata per locale
    page.tsx         → assembles every section for a given locale
  api/contact/route.ts → contact form submission endpoint (stub)
  globals.css         → design tokens, Georgian typography overrides, base styles
components/            → one component per section, all client components where interactive
dictionaries/
  en.ts, ka.ts         → all copy for both locales, typed against lib/types.ts
lib/
  dictionaries.ts       → locale loader + validity helpers
  types.ts              → the Dictionary shape both locale files must satisfy
middleware.ts            → detects locale (cookie → Accept-Language → default) and redirects
```

## How the i18n works

- Every route lives under `/en/...` or `/ka/...`. There's no top-level
  `app/layout.tsx` — `app/[lang]/layout.tsx` is the root layout, which is the
  pattern Next.js's own i18n routing example uses, and it's what lets the
  `<html lang>` attribute change per locale.
- `middleware.ts` redirects `/` (or any localeless path) to the detected
  locale, preferring a previously-set `NEXT_LOCALE` cookie, then the
  browser's `Accept-Language` header, then English.
- Adding a third language: create `dictionaries/xx.ts` satisfying the
  `Dictionary` type, register it in `lib/dictionaries.ts`'s `locales` array
  and `dictionaries` map, and add its font (if it needs one beyond Latin) in
  `app/[lang]/layout.tsx`.

## Notes on the Georgian typeface

`Syne` and `Space Grotesk` (the Latin display/body faces) don't include
Georgian glyphs. `app/globals.css` swaps both `--font-heading` and
`--font-body` to `Noto Sans Georgian` whenever `<html lang="ka">`, and relaxes
line-height/letter-spacing on that locale so Georgian ascenders/descenders
don't clip against the tighter Latin type scale.

## Performance choices

- Hero and showreel videos use the **facade pattern**: nothing but a poster
  image loads until the visitor presses play (showreel) or the section
  scrolls into view (hero uses `preload="none"` with a poster).
- Portfolio preview clips only start loading when a card is hovered/tapped,
  so a 6-item grid doesn't mean six autoplaying videos on page load.
- All section reveals use `whileInView` with `viewport={{ once: true }}` so
  animations don't re-trigger or run off-screen.
- `prefers-reduced-motion` is respected globally (see `app/globals.css`) —
  the custom cursor and running timecode also check it directly before
  animating.

## Tech stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion ·
lucide-react
