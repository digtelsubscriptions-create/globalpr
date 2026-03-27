/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#137570', // Teal
          dark: '#003a36',    // Dark Teal
          light: '#1a918b',   // Lighter Teal (derived)
        },
        accent: {
          DEFAULT: '#cab291', // Gold/Beige
          light: '#e0cbae',
        },
        dark: {
          DEFAULT: '#020305', // Black/Dark
          lighter: '#1a1c21',
        },
        light: '#ffffff',
      },
      keyframes: {
        gradient: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      animation: {
        gradient: 'gradient 8s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
