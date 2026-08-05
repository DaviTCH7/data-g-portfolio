import type { Dictionary } from '@/lib/types';

const en: Dictionary = {
  meta: {
    title: 'Data G — Cinematic Videographer & Editor, Tbilisi',
    description:
      'Data G is a Tbilisi-based videographer and editor crafting cinematic visuals for commercials, music videos, and short films.',
  },
  nav: {
    showreel: 'Showreel',
    work: 'Work',
    services: 'Services',
    process: 'Process',
    contact: 'Contact',
    cta: 'Book Shoot',
    langLabel: 'Language',
  },
  hero: {
    eyebrow: 'Videographer & Editor — Tbilisi, Georgia',
    headline: 'CINEMATIC VISUALS & EDITING',
    tagline:
      'Capturing emotion, pacing, and visual storytelling across commercial, music, and social media work.',
    watchShowreel: 'Watch Showreel',
    getInTouch: 'Get in Touch',
    location: 'Based in Tbilisi — available worldwide',
    scrollHint: 'Scroll',
  },
  showreel: {
    eyebrow: 'Reel — 2026',
    title: 'The Showreel',
    subtitle: 'A two-minute cut of the work that best represents how I shoot and edit.',
    play: 'Play',
    pause: 'Pause',
    mute: 'Mute',
    unmute: 'Unmute',
    fullscreen: 'Fullscreen',
  },
  portfolio: {
    eyebrow: 'Selected Work',
    title: 'The Portfolio',
    subtitle: 'A running record of commercial, music, and narrative projects — hover any frame to preview.',
    filters: {
      all: 'All',
      commercials: 'Commercials',
      music: 'Music Videos',
      films: 'Short Films',
      reels: 'Reels / Social',
    },
    viewProject: 'View project',
    items: [
      {
        id: 'p1',
        title: 'Firefly',
        client: 'Local Brand Co.',
        category: 'commercials',
        year: '2026',
        thumb: '/images/portfolio/firefly.jpg',
        preview: '/videos/previews/firefly.mp4',
      },
      {
        id: 'p2',
        title: 'Wax & Wire',
        client: 'Independent Artist',
        category: 'music',
        year: '2025',
        thumb: '/images/portfolio/wax-wire.jpg',
        preview: '/videos/previews/wax-wire.mp4',
      },
      {
        id: 'p3',
        title: 'Old Tbilisi',
        client: 'Personal Project',
        category: 'films',
        year: '2025',
        thumb: '/images/portfolio/old-tbilisi.jpg',
        preview: '/videos/previews/old-tbilisi.mp4',
      },
      {
        id: 'p4',
        title: 'Nocturne',
        client: 'Recording Artist',
        category: 'music',
        year: '2025',
        thumb: '/images/portfolio/nocturne.jpg',
        preview: '/videos/previews/nocturne.mp4',
      },
      {
        id: 'p5',
        title: 'Launch Day',
        client: 'Startup Client',
        category: 'commercials',
        year: '2024',
        thumb: '/images/portfolio/launch-day.jpg',
        preview: '/videos/previews/launch-day.mp4',
      },
      {
        id: 'p6',
        title: 'After Hours',
        client: 'Hospitality Group',
        category: 'reels',
        year: '2024',
        thumb: '/images/portfolio/after-hours.jpg',
        preview: '/videos/previews/after-hours.mp4',
      },
    ],
  },
  services: {
    eyebrow: 'What I Do',
    title: 'Services',
    subtitle: 'From first frame to final export, every stage handled under one roof.',
    items: [
      {
        title: 'Video Production & Direction',
        description:
          'On-set direction built around light, blocking, and camera movement that serves the story rather than the gear list.',
        points: ['Cinematography', 'Lighting design', 'Storyboarding'],
      },
      {
        title: 'Post-Production & Editing',
        description:
          'Rhythm-first editing — pacing that matches the music, the message, or the moment being cut.',
        points: ['Pacing & structure', 'Sound design', 'Rhythm editing'],
      },
      {
        title: 'Color Grading & Motion Graphics',
        description:
          'A consistent, cinematic look built with custom LUTs, finished with restrained VFX and title work.',
        points: ['Cinematic LUTs', 'VFX compositing', 'Title animation'],
      },
    ],
  },
  process: {
    eyebrow: 'How a Project Runs',
    title: 'Creative Workflow',
    subtitle: 'Four stages, start to delivery — the same sequence on every project, small or large.',
    steps: [
      {
        number: '01',
        title: 'Concept & Planning',
        description: 'Pre-production: references, shot lists, locations, and a schedule everyone agrees on.',
      },
      {
        number: '02',
        title: 'Production & Shooting',
        description: 'On-location capture of raw footage — camera, light, and sound handled on set.',
      },
      {
        number: '03',
        title: 'Post-Production',
        description: 'Rough cut, sound design, and color grade, reviewed together at each pass.',
      },
      {
        number: '04',
        title: 'Delivery & Optimization',
        description: 'Final exports optimized for every platform the film will actually live on.',
      },
    ],
  },
  contact: {
    eyebrow: 'Start a Project',
    title: 'Book a Shoot',
    subtitle: 'Tell me about the project — I reply within one business day.',
    form: {
      name: 'Name',
      namePlaceholder: 'Your full name',
      email: 'Email',
      emailPlaceholder: 'you@email.com',
      projectType: 'Project Type',
      projectTypeOptions: ['Commercial', 'Music Video', 'Short Film', 'Reels / Social', 'Other'],
      budget: 'Estimated Budget',
      budgetOptions: ['$500 – $1,000', '$1,000 – $3,000', '$3,000+'],
      message: 'Message',
      messagePlaceholder: "Tell me about the project, timeline, and location...",
      submit: 'Send Request',
      submitting: 'Sending...',
      success: "Request received. I'll reply within one business day.",
      error: 'Something went wrong — please try again or email directly.',
    },
    directContact: 'Prefer email or a direct message? Reach out on any platform below.',
  },
  footer: {
    tagline: 'Cinematic visuals & editing, out of Tbilisi.',
    rights: 'All rights reserved.',
    location: 'Tbilisi, Georgia',
    social: 'Follow the work',
  },
};

export default en;
