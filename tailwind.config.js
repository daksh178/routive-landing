/** @type {import('tailwindcss').Config} */

// Brand colours come from the OKLCH CSS variables in src/index.css (same values as the main app).
// Wrapping them in color-mix with <alpha-value> makes opacity modifiers like bg-primary/10 work.
const token = (name) => `color-mix(in oklch, var(--${name}) calc(<alpha-value> * 100%), transparent)`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: token('background'),
        foreground: token('foreground'),
        card: {
          DEFAULT: token('card'),
          foreground: token('card-foreground')
        },
        primary: {
          DEFAULT: token('primary'),
          foreground: token('primary-foreground'),
          hover: token('primary-hover'),
          deep: token('primary-deep')
        },
        secondary: {
          DEFAULT: token('secondary'),
          foreground: token('secondary-foreground')
        },
        muted: {
          DEFAULT: token('muted'),
          foreground: token('muted-foreground')
        },
        accent: {
          DEFAULT: token('accent'),
          foreground: token('accent-foreground')
        },
        border: token('border'),
        input: token('input'),
        ring: token('ring')
      },
      borderRadius: {
        DEFAULT: 'var(--radius)',
        xl: 'var(--radius)',
        '2xl': 'calc(var(--radius) + 0.25rem)',
        '3xl': 'calc(var(--radius) + 0.625rem)'
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif']
      },
      boxShadow: {
        glow: '0 0 25px -4px rgba(234, 88, 12, 0.25)',
        'glow-lg': '0 0 40px -8px rgba(234, 88, 12, 0.35)',
        glass: '0 8px 30px 0 rgba(0, 0, 0, 0.04)',
        card: '0 2px 12px -2px rgba(40, 25, 10, 0.06)'
      }
    }
  },
  plugins: []
};
