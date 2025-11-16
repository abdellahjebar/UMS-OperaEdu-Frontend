/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#123A5A',
          dark: '#0D2A42',
          light: '#1B4D75',
        },
        secondary: {
          DEFAULT: '#B8860B',
          dark: '#9A7109',
          light: '#D4A420',
        },
        neutral: {
          bg: '#F5F6F8',
          panel: '#E0E4EB',
          text: '#8893A5',
          body: '#1F2937',
          divider: '#E5E7EB',
          icon: '#4A5568',
        },
        success: '#2F855A',
        warning: '#B7791F',
        danger: '#C53030',
        info: '#2B6CB0',
      },
      fontFamily: {
        serif: ['"Merriweather"', '"Libre Baskerville"', 'Georgia', 'serif'],
        sans: ['"Inter"', '"Source Sans Pro"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '4px',
      },
      transitionDuration: {
        fast: '150ms',
        normal: '200ms',
        slow: '300ms',
      },
      transitionTimingFunction: {
        'custom': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
