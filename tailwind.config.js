/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        page: 'var(--bg-page)',
        surface: 'var(--bg-surface)',
        card: 'var(--bg-card)',
        subtle: 'var(--border-subtle)',
        accent: 'var(--accent)',
        'accent-secondary': 'var(--accent-secondary)',
        'accent-soft': 'var(--accent-soft)',
        ink: 'var(--text-primary)',
        muted: 'var(--text-muted)',
        cta: 'var(--cta-bg)',
        'cta-ink': 'var(--cta-text)',
        obsidian: '#111012',
        charcoal: '#1A181B',
        ivory: '#FAF8F5',
        sand: '#EAE3D9',
        brass: '#B8868A',
        terracotta: '#5D3E45',
        espresso: '#262123',
        roseclay: '#F5ECEC'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif']
      },
      keyframes: {
        'sheet-up': {
          '0%': { transform: 'translateY(100%)', opacity: '0.85' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        'goal-shine': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' }
        }
      },
      animation: {
        'sheet-up': 'sheet-up 240ms cubic-bezier(0.16, 1, 0.3, 1)',
        'goal-shine': 'goal-shine 2.4s ease-in-out infinite'
      }
    }
  },
  plugins: []
};
