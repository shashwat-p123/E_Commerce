/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F4EBE0', // The warm background color from the image
        ocean: '#111111', // Reused for deep darks / blacks
        teal: '#FFFFFF',  // Reused for pure crisp white on pills
        lavender: '#EFE2D3', // Slightly darker cream for borders
        coral: '#F05C26',  // The vibrant burnt orange circle
      },
      fontFamily: {
        heading: ['"Inter"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
        'arch': '50% 50% 0 0',
      }
    },
  },
  plugins: [],
}
