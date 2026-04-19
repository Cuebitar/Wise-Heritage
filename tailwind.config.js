/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app.vue',
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.{vue,js,ts}',
    './pages/**/*.{vue,js,ts}',
    './composables/**/*.{js,ts}',
    './plugins/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f6f1e8',
          100: '#eadfcd',
          200: '#ddc6a6',
          300: '#cfa66d',
          400: '#b58652',
          500: '#94663c',
        },
        dental: {
          blue: '#2e8c8b',
          'blue-light': '#9fe0d1',
          'blue-dark': '#13364a',
          sky: '#7fc6c4',
          white: '#fffaf3',
          'gray-light': '#f3efe7',
          text: '#102532',
          secondary: '#5a6d75',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        heading: ['"Cormorant Garamond"', 'serif'],
      },
      boxShadow: {
        card: '0 25px 70px rgba(16, 37, 50, 0.12)',
        'card-hover': '0 35px 80px rgba(10, 33, 49, 0.18)',
        btn: '0 18px 38px rgba(46, 140, 139, 0.28)',
      },
      keyframes: {
        pulseSoft: {
          '0%, 100%': { opacity: '0.7', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.03)' },
        },
      },
      animation: {
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
