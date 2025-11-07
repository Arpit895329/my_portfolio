/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // This enables the 'dark' variant
  theme: {
    extend: {
      colors: {
        'primary-light': '#F7F8FC',
        'secondary-light': '#FFFFFF',
        'text-light': '#1F2937',
        'primary-dark': '#111827', // Dark gray
        'secondary-dark': '#1F2937', // Lighter dark
        'text-dark': '#E5E7EB', // Light gray text
        'accent': '#4F46E5', // Indigo
        'accent-hover': '#4338CA',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // A clean, modern font
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
      },
    },
  },
  plugins: [],
}