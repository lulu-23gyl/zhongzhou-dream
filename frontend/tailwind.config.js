/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'palace-red': '#C8102E',
        'palace-gold': '#D4AF37',
        'palace-dark': '#8B0000',
        'rice-paper': '#F5F0E6',
        'ink-black': '#2C2C2C',
        'jade-green': '#00A497',
      },
      fontFamily: {
        'calligraphy': ['Ma Shan Zheng', 'STKaiti', 'KaiTi', 'serif'],
        'song': ['Noto Serif SC', 'SimSun', 'serif'],
      },
      backgroundImage: {
        'paper-texture': "url('/images/paper-texture.png')",
      }
    },
  },
  plugins: [],
}
