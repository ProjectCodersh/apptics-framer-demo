/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        green: {
          DEFAULT: '#00E87A',
          dark: '#00C068',
        },
        bg: '#080810',
        navy: '#0A0A14',
      },
      fontFamily: {
        display: ['Satoshi', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(0,232,122,0.25)',
        'glow-sm': '0 0 20px rgba(0,232,122,0.15)',
        'glow-lg': '0 0 80px rgba(0,232,122,0.2)',
        card: '0 4px 24px rgba(0,0,0,0.4)',
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
