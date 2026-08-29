/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          1000: '#08090d',
          950: '#0B0D10',
          900: '#111318',
          850: '#161A21',
          800: '#1C2129',
          700: '#252A33',
          600: '#323844',
          500: '#4B5363',
        },
        accent: {
          50: '#e6fff0',
          100: '#c4ffdf',
          200: '#9bffc6',
          300: '#6effad',
          400: '#39FF88',
          500: '#1fe87a',
          600: '#10b85c',
          700: '#0a8a47',
          800: '#085f33',
        },
        'accent-dim': 'rgba(57, 255, 136, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        editorial: '-0.035em',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(57, 255, 136, 0.25), 0 12px 40px -16px rgba(57, 255, 136, 0.35)',
        'glow-soft': '0 0 0 1px rgba(57, 255, 136, 0.15), 0 6px 24px -10px rgba(57, 255, 136, 0.20)',
        edge: 'inset 0 1px 0 0 rgba(255,255,255,0.04)',
        'ide-window': '0 24px 60px -28px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.06)',
      },
      backgroundImage: {
        'blueprint':
          'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)',
        'blueprint-soft':
          'radial-gradient(circle at 1px 1px, rgba(57, 255, 136, 0.18) 1px, transparent 0)',
        'grid-faint':
          'linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, rgba(57,255,136,0) 0deg, rgba(57,255,136,0.18) 90deg, rgba(57,255,136,0) 180deg)',
      },
      backgroundSize: {
        'blueprint-md': '28px 28px',
        'blueprint-lg': '56px 56px',
        'grid-md': '64px 64px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'caret-blink': {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.4)' },
        },
        'glow-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'orbit': {
          '0%': { transform: 'translate(-50%, -50%) rotate(0deg) translateX(80px) rotate(0deg)' },
          '100%': { transform: 'translate(-50%, -50%) rotate(360deg) translateX(80px) rotate(-360deg)' },
        },
        'shimmer-line': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
animation: {
        'fade-up': 'fade-up 800ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'caret-blink': 'caret-blink 1s steps(2, jump-none) infinite',
        'marquee': 'marquee 30s linear infinite',
        'marquee-slow': 'marquee 80s linear infinite',
        'marquee-reverse': 'marquee-reverse 45s linear infinite',
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
        'glow-spin': 'glow-spin 20s linear infinite',
        'shimmer-line': 'shimmer-line 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}