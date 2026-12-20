/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        espresso: '#211A19',
        ivory: '#F8F4EF',
        champagne: '#C5A47E',
        'champagne-ink': '#7C5D3B',
        rose: '#B9827B',
        taupe: '#A99A8B',
        charcoal: '#302B29',
        'warm-border': '#E4DBCF',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        editorial: '80rem',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
