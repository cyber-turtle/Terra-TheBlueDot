/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['SF Pro Display', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideOut: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100%)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        loading: {
          '0%': { width: '0%', transform: 'translateX(-100%)' },
          '50%': { width: '100%', transform: 'translateX(0)' },
          '100%': { width: '0%', transform: 'translateX(100%)' },
        }
      },
      animation: {
        slideIn: 'slideIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        slideOut: 'slideOut 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        fadeIn: 'fadeIn 0.3s ease-out',
        fadeOut: 'fadeOut 0.3s ease-in forwards',
        loading: 'loading 1.5s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
