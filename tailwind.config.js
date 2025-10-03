/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        nextBlack: '#000000',
        nextBlackBackground: '#000000'
      },
    },
  },
  plugins: [],
};
