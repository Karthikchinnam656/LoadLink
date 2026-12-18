/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#12345A',
          dark: '#0B223C',
          light: '#1C4B7E',
        },
        skybrand: {
          DEFAULT: '#2999D6',
          light: '#EBF6FC',
          soft: '#D5EDFA',
        },
        cargo: {
          DEFAULT: '#F28C28',
          dark: '#D97414',
          light: '#FFF3E6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -10px rgba(18, 52, 90, 0.12)',
        glow: '0 12px 35px -8px rgba(41, 153, 214, 0.35)',
      },
    },
  },
  plugins: [],
};
