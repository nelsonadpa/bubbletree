/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'rwanda-blue': '#00A1DE',
        'rwanda-green': '#00A651',
        'rwanda-yellow': '#FDDA24',
      },
    },
  },
  plugins: [],
}
