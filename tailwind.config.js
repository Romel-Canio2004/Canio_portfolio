export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      boxShadow: {
        glow: '0 20px 70px rgba(56, 189, 248, 0.12)',
      },
      colors: {
        brand: {
          light: '#0ea5e9',
          dark: '#38bdf8',
        },
      },
    },
  },
  plugins: [],
}
