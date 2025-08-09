/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Professional dark theme palette
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        accent: {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
        },
        dark: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(56, 189, 248, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(56, 189, 248, 0.5)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        // Professional depth shadows
        'soft': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'medium': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'large': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        
        // Enhanced glassmorphism shadows
        'glass': '0 8px 32px 0 rgba(15, 23, 42, 0.4), 0 2px 16px 0 rgba(56, 189, 248, 0.1)',
        'glass-lg': '0 25px 50px -12px rgba(15, 23, 42, 0.5), 0 8px 32px 0 rgba(56, 189, 248, 0.15)',
        'glass-xl': '0 35px 60px -12px rgba(15, 23, 42, 0.6), 0 12px 40px 0 rgba(56, 189, 248, 0.2)',
        
        // Professional glow effects
        'glow': '0 0 20px rgba(56, 189, 248, 0.3), 0 0 40px rgba(56, 189, 248, 0.1)',
        'glow-lg': '0 0 30px rgba(56, 189, 248, 0.4), 0 0 60px rgba(56, 189, 248, 0.15)',
        'glow-purple': '0 0 20px rgba(217, 70, 239, 0.3), 0 0 40px rgba(217, 70, 239, 0.1)',
        'glow-purple-lg': '0 0 30px rgba(217, 70, 239, 0.4), 0 0 60px rgba(217, 70, 239, 0.15)',
        
        // Elevated card shadows
        'card': '0 4px 16px 0 rgba(15, 23, 42, 0.2), 0 2px 8px 0 rgba(56, 189, 248, 0.05)',
        'card-hover': '0 12px 32px 0 rgba(15, 23, 42, 0.3), 0 4px 16px 0 rgba(56, 189, 248, 0.1)',
        'card-active': '0 20px 40px 0 rgba(15, 23, 42, 0.4), 0 8px 24px 0 rgba(56, 189, 248, 0.15)',
        
        // Modal and overlay shadows
        'modal': '0 50px 100px -20px rgba(0, 0, 0, 0.5), 0 30px 60px -30px rgba(15, 23, 42, 0.8)',
        'overlay': '0 25px 50px -12px rgba(0, 0, 0, 0.4)',
        
        // Inner shadows for depth
        'inner-soft': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
        'inner-medium': 'inset 0 2px 8px 0 rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}
