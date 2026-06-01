/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      colors: {
        teal: {
          950: '#061E24',
          900: '#0F3D4A',
          800: '#0F4C5C',
          700: '#156070',
          600: '#1A7A8C',
          500: '#2196A8',
          400: '#2AAFC4',
          300: '#5CC8DC',
          200: '#99DEE9',
          100: '#CCF0F5',
          50:  '#EAF7FA',
        },
        cream: {
          50:  '#F8FAFA',
          100: '#F0F6F7',
          200: '#E4F0F2',
        },
        gold: {
          DEFAULT: '#C4924A',
          light:   '#D4A862',
          dark:    '#A87832',
        },
      },
    },
  },
  plugins: [],
}
