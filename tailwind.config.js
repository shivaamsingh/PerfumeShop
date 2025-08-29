/** @type {import('tailwindcss').Config} */
export default {
   content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: { colors: {
        'brand-gold': '#c09578',
        'brand-deep-blue': '#222831',
        'brand-light-gray': '#f7f7f7',
        'brand-dark-gray': '#393E46', // Added for more depth
      },
      fontFamily: {
        'serif': ['"Playfair Display"', 'serif'],
        'sans': ['"Lato"', 'sans-serif'],
      }},
  },
  plugins: [],
}

