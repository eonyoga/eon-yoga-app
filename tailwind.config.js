/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#1D2D23',
        'cream-soft': '#24382C',
        ink: '#F3EFE6',
        sage: {
          DEFAULT: '#9BC0A4',
          deep: '#B8D6BF',
          soft: '#87AA90',
          light: '#CBE0D0',
          ink: '#1D2D23',
        },
      },
      fontFamily: {
        display: [
          '"Inter"',
          '"Pretendard Variable"',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'sans-serif',
        ],
        sans: [
          '"Inter"',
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
