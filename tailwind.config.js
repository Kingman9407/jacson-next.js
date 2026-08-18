/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        havelock: ['"havelock-titling-variable"', 'sans-serif'],
        playfair: ['var(--font-playfair)'],
        inter: ['var(--font-inter)'],
      },
      screens: {
        'xxl': '1800px', // custom breakpoint
      },
    },
  },
  plugins: [],
};
