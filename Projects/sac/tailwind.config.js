/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Includes React files
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      colors: {
        ink: '#0A0503',
        cocoa: '#150B05',
        mahogany: '#26130A',
        champagne: '#E8D5A4',
        ivory: '#F7F1E3',
        gold: {
          50: '#FBF3DF',
          100: '#F5E7C6',
          200: '#EAD196',
          300: '#DFBC6B',
          400: '#D4A648',
          500: '#C9962F',
          600: '#A87A24',
          700: '#835D1C',
          800: '#5E4114',
          900: '#3A280C',
        },
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'none' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s ease-out both',
        'slow-zoom': 'slow-zoom 12s ease-in-out infinite alternate',
        shimmer: 'shimmer 2.5s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
