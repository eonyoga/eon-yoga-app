/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FCF9F4',
        'cream-soft': '#F7F2E9',
        ink: '#1E2420',
        sage: {
          DEFAULT: '#4D6654',
          deep: '#3C5143',
          soft: '#7A9480',
          light: '#9BC0A4',
          ink: '#1E2420',
        },
      },
      fontFamily: {
        sans: [
          '"Pretendard Variable"',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'Roboto',
          'sans-serif',
        ],
        serif: ['"Gowun Batang"', '"Noto Serif KR"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
