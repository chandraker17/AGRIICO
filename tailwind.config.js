/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        earth: {
          50: '#f7f7f1',
          100: '#efefe3',
          200: '#dedec7',
          300: '#c7c6a4',
          400: '#aea87d',
          500: '#948f61',
          600: '#7a744e',
          700: '#605a3f',
          800: '#474232',
          900: '#2f2c22',
        },
        moss: {
          50: '#f2f8f2',
          100: '#e2f1e4',
          200: '#c3e2c9',
          300: '#97caa3',
          400: '#67ae7a',
          500: '#45935d',
          600: '#327449',
          700: '#295b3c',
          800: '#214831',
          900: '#173022',
        },
        clay: {
          50: '#fbf5f2',
          100: '#f6e7dd',
          200: '#edcdbb',
          300: '#e1a991',
          400: '#d58467',
          500: '#c96a4c',
          600: '#a5513a',
          700: '#82412f',
          800: '#643327',
          900: '#45221a',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(23, 48, 34, 0.08)',
        lift: '0 14px 40px rgba(23, 48, 34, 0.12)',
      },
    },
  },
  plugins: [],
}

