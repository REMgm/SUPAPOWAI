/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        'spw-coral': '#E94560',
        'spw-coral-light': '#FF6B8A',
        'spw-deep': '#0D1117',
        'spw-navy': '#0F3460',
        'spw-purple': '#533483',
        'spw-glow': '#FF6B6B',
        'spw-neon': '#FF2D8F',
        'spw-cyan': '#00D4FF',
        'spw-green': '#27AE60',
        'spw-warn': '#F2994A',
        'spw-bg': {
          primary: '#0A0A12',
          secondary: '#0D0D1A',
          card: '#12121F',
          elevated: '#1A1A2E',
        },
        'spw-text': {
          primary: '#F4F6FF',
          secondary: '#A0A0C0',
          muted: '#6B6B80',
        },
        'spw-border': {
          DEFAULT: '#1E1E38',
          hover: '#2E2E50',
          active: '#E94560',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'spw-glow-radial': 'radial-gradient(ellipse at center, rgba(233,69,96,0.15) 0%, transparent 70%)',
        'spw-grid': 'linear-gradient(rgba(30,30,56,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(30,30,56,0.5) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '60px 60px',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(233,69,96,0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(233,69,96,0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
