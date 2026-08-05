import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#000000',
        surface: '#0A0A0A',
        surface2: '#121212',
        line: 'rgba(255,255,255,0.08)',
        gold: {
          DEFAULT: '#F59E0B',
          dim: '#B8790A',
          glow: 'rgba(245,158,11,0.35)',
        },
        silver: '#C9CDD3',
        ink: '#EDEDED',
        mute: '#8A8A8E',
      },
      fontFamily: {
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        widest2: '0.32em',
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        'letterbox-in': {
          '0%': { height: '0%' },
          '100%': { height: '12%' },
        },
        'rec-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.25' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'rec-pulse': 'rec-pulse 1.6s ease-in-out infinite',
        'marquee': 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
