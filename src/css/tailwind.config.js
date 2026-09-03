// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      keyframes: {
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        'gradient-bg': 'gradientShift 8s ease infinite',
      },
    },
  },
};
