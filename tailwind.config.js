/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // PowerTech brand system — exact values as specified by the client.
        carbon: {
          950: '#0A1118', // navbar, hero, footer
          900: '#172633', // cards, dark sections
          800: '#1C3040', // derived: one step up from 900, for layered dark UI
          700: '#28404F', // derived: borders/dividers on dark backgrounds
          600: '#38566A', // derived: hover borders on dark backgrounds
          500: '#4E7185', // derived: lightest dark-scale step
        },
        ash: {
          100: '#F4F7F8', // light backgrounds
          200: '#DCE3E6', // derived: light-scale border/divider
          300: '#84929C', // secondary text
        },
        power: {
          red: '#D71920',
          redDeep: '#B5121B',
          redText: '#EC5F65', // lightened for small text-on-dark — WCAG AA (4.5:1+); buttons/logo/large text keep exact #D71920
        },
        // Hero-section-only palette, as specified by the client for that
        // section specifically. Kept separate from the sitewide `power`/
        // `carbon`/`ash` tokens above so nothing outside Hero.jsx is affected.
        hero: {
          red: '#EB1425',
          redHover: '#BC101E',
          navy: '#0F172A',
          blue: '#0284C7',
          white: '#FFFFFF',
          soft: '#F8FAFC',
          muted: '#475569',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'grid-lines':
          'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
      },
      boxShadow: {
        glow: '0 0 60px -10px rgba(215,25,32,0.45)',
      },
    },
  },
  plugins: [],
};
