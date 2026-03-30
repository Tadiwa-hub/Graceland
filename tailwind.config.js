/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FDFCFB',
          100: '#FBF8F1',
          200: '#F4EBD0',
          300: '#E8DCC4',
          400: '#D9C5A0',
          500: '#C5A059', // Muted Gold
          600: '#A68045',
          700: '#876233',
          800: '#684824',
          900: '#4A3218',
          DEFAULT: '#C5A059',
        },
        secondary: {
          50: '#F2F3F4',
          100: '#E5E7E9',
          500: '#1A1F24', // Deep Slate
          600: '#15191D',
          700: '#101316',
          DEFAULT: '#1A1F24',
        },
        accent: {
          DEFAULT: '#E8DCC4', // Champagne
        }
      },
      fontFamily: {
        serif: ['Montserrat', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(0, 0, 0, 0.1)',
        'premium-hover': '0 20px 40px -15px rgba(0, 0, 0, 0.15)',
      }
    },
  },
  plugins: [],
}
