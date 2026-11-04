/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif', '"Cormorant Garamond"'],
        sans: ['Montserrat', 'sans-serif'],
      },
      fontSize: {
        '5.5xl': ['3.375rem', // 54px
          {
            lineHeight: '1.2',
            letterSpacing: '-0.02em',
          },
        ],
      },

      keyframes: {
        'subtle-bounce': {
          '0%, 100%': {
            transform: 'translateY(0)',
            animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)',
          },
          '50%': {
            transform: 'translateY(-4px)', // <--- Aquí controlas que solo se mueva 4px
            animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)',
          },
        },
      },
      animation: {
        'subtle-bounce': 'subtle-bounce 2s infinite',
      },

    },
  },
  plugins: [],
}
