import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)',
        },
        popover: {
          DEFAULT: 'var(--popover)',
          foreground: 'var(--popover-foreground)',
        },
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)',
        },
        destructive: {
          DEFAULT: 'var(--destructive)',
          foreground: 'var(--destructive-foreground)',
        },
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
        bronze: 'var(--bronze)',
        scrim: 'var(--scrim)',
        'aura-1': 'var(--aura-1)',
        'aura-2': 'var(--aura-2)',
        'aura-3': 'var(--aura-3)',
        'aura-4': 'var(--aura-4)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Anton', 'sans-serif'],
        archivo: ['var(--font-archivo)', 'Archivo Black', 'sans-serif'],
        sans: ['var(--font-sans)', 'Manrope', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'monospace'],
        doto: ['var(--font-doto)', 'Doto', 'monospace'],
        script: ['var(--font-script)', 'Mrs Saint Delafield', 'cursive'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      animation: {
        drift1: 'drift1 22s ease-in-out infinite',
        drift2: 'drift2 28s ease-in-out infinite',
        drift3: 'drift3 34s ease-in-out infinite',
        marquee: 'marquee 25s linear infinite',
        glitch: 'glitch 3s infinite',
        stamp: 'stamp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        drift1: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(40px, -60px) scale(1.08)' },
        },
        drift2: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(-50px, 40px) scale(0.95)' },
        },
        drift3: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(30px, 50px) scale(1.05)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        stamp: {
          '0%': { transform: 'scale(2) rotate(-12deg)', opacity: '0' },
          '100%': { transform: 'scale(1) rotate(-6deg)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
