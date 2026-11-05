import tailwindcssAnimate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'Manrope', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Instrument Serif', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'IBM Plex Mono', 'monospace'],
      },
      colors: {
        ink: 'var(--ink)',
        paper: 'var(--paper)',
        white: 'var(--white)',
        signal: 'var(--signal)',
        'signal-hover': 'var(--signal-hover)',
        field: 'var(--field)',
        alloy: 'var(--alloy)',
        line: 'var(--line)',
      },
      borderRadius: {
        DEFAULT: '2px',
        sm: '1px',
        md: '3px',
        lg: '4px',
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
