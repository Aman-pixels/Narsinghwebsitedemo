/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#111111',
          charcoal: '#1F1F1F',
          darkGray: '#333333',
          mutedGray: '#666666',
          lightGray: '#888888',
          border: '#E5E3DF',
          bg: '#FAF8F5',
          cream: '#F4F2EC',
          white: '#FFFFFF',
          accent: '#A39B8E',
        }
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.2em',
        mega: '0.25em',
      }
    },
  },
  plugins: [],
}
