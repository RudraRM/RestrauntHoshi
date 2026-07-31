import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Hoshi Ranch Brand Palette
        'bbq-smoke': '#121212',
        'bbq-charcoal': '#1a1a1a',
        'espresso': '#2a2520',
        'ember': '#FF5722',
        'ember-light': '#FF8A50',
        'ember-dark': '#E64A19',
        'terracotta': '#E07856',
        'matcha': '#6DA86E',
        'matcha-light': '#9FBF9F',
        'matcha-dark': '#4A7A4E',
        'clay': '#D4745F',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
      backgroundImage: {
        'gradient-dark': 'linear-gradient(135deg, #121212 0%, #2a2520 100%)',
        'gradient-ember': 'linear-gradient(135deg, #FF5722 0%, #E64A19 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
