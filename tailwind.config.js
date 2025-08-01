/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'inter-tight': ['Inter Tight', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#EE6F4B',
        dark: '#161723',
        light: '#424153',

      },
    },
  },
  plugins: [],
}
