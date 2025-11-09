/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cyber-blue': '#00D3C4',
        'deep-navy': '#031E2E',
        'aqua': {
          50: '#E0F7FA',
          100: '#B2EBF2',
          200: '#80DEEA',
          300: '#4DD0E1',
          400: '#26C6DA',
          500: '#00D3C4',
          600: '#00ACC1',
          700: '#0097A7',
          800: '#00838F',
          900: '#006064',
        },
      },
      fontFamily: {
        'heading': ['Poppins', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'aqua-gradient': 'linear-gradient(135deg, #00D3C4 0%, #00ACC1 50%, #0097A7 100%)',
        'cyber-gradient': 'linear-gradient(135deg, #00D3C4 0%, #031E2E 100%)',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 211, 196, 0.5)',
        'glow-lg': '0 0 40px rgba(0, 211, 196, 0.7)',
      },
    },
  },
  plugins: [],
}

