export type Locale = 'en' | 'ka';

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: 'commercials' | 'music' | 'films' | 'reels';
  year: string;
  thumb: string;
  preview: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    showreel: string;
    work: string;
    services: string;
    process: string;
    contact: string;
    cta: string;
    langLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    tagline: string;
    watchShowreel: string;
    getInTouch: string;
    location: string;
    scrollHint: string;
  };
  showreel: {
    eyebrow: string;
    title: string;
    subtitle: string;
    play: string;
    pause: string;
    mute: string;
    unmute: string;
    fullscreen: string;
  };
  portfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      commercials: string;
      music: string;
      films: string;
      reels: string;
    };
    viewProject: string;
    items: PortfolioItem[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { title: string; description: string; points: string[] }[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { number: string; title: string; description: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      projectType: string;
      projectTypeOptions: string[];
      budget: string;
      budgetOptions: string[];
      message: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      success: string;
      error: string;
    };
    directContact: string;
  };
  footer: {
    tagline: string;
    rights: string;
    location: string;
    social: string;
  };
}
