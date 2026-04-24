/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      keyframes: {
        // vertical sliding of the cards
        slide: {
          '0%, 28%': { transform: 'translateY(0%)' },
          '33%, 61%': { transform: 'translateY(-100%)' },
          '66%, 95%': { transform: 'translateY(-200%)' },
          '100%': { transform: 'translateY(0%)' },
        },
        // zoom in/out effect for the images
        zoom: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.15)' },
        }
      },
      animation: {
        'cycle-vertical': 'slide 15s infinite ease-in-out',
        'image-zoom': 'zoom 5s infinite ease-in-out',
      },
    },
  },
}