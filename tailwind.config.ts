import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      screens: {
        xs: '480px',
      },
      colors: {
        bg:         '#0A0A0A',
        surface:    '#111827',
        line:       'rgba(255,255,255,0.07)',
        text:       '#F8FAFC',
        muted:      '#94A3B8',
        gold:       '#D4AF37',
        goldDark:   '#B8941F',
        goldLight:  '#E8C84A',
        amber:      '#F59E0B',
        brand:      '#D4AF37',   // kept for backward compat — maps to gold
        accent:     '#F59E0B',
      },
      maxWidth: {
        container: '1440px',
      },
      boxShadow: {
        glow:      '0 0 0 1px rgba(212,175,55,0.1), 0 20px 60px rgba(0,0,0,0.5)',
        card:      '0 4px 24px rgba(0,0,0,0.4), 0 1px 4px rgba(0,0,0,0.3)',
        gold:      '0 8px 32px rgba(212,175,55,0.2)',
        'gold-lg': '0 12px 48px rgba(212,175,55,0.35)',
        inner:     'inset 0 1px 0 rgba(255,255,255,0.06)',
      },
      borderRadius: {
        xl2: '1.5rem',
        '3xl': '2rem',
      },
      letterSpacing: {
        cinema: '0.22em',
      },
      backgroundImage: {
        vignette:      'radial-gradient(circle at top, rgba(212,175,55,0.07), transparent 40%)',
        grid:          'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
        'gold-amber':  'linear-gradient(135deg, #D4AF37, #F59E0B)',
        'card-hover':  'linear-gradient(135deg, rgba(212,175,55,0.07), rgba(245,158,11,0.05))',
        'gold-fade':   'linear-gradient(180deg, rgba(212,175,55,0.12) 0%, transparent 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
