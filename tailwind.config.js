/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        drops: {
          ink: '#1B1B1B',
          mute: '#6B6B6B',
          line: '#F0F0F0',
          accent: '#F47C3E',
          soft: '#F6F6F6',
          placeholder: '#9A9A9A',
          disabled: '#888888',
          faint: '#B6B6B6',
          danger: '#FF4345',
          success: '#169953',
        },
      },
      fontFamily: {
        geist: ['Geist_400Regular'],
        'geist-medium': ['Geist_500Medium'],
      },
      keyframes: {
        'pop-in': {
          '0%': { opacity: '0', transform: 'translateY(16px) scale(0.94)' },
          '70%': { opacity: '1', transform: 'translateY(0px) scale(1.03)' },
          '100%': { opacity: '1', transform: 'translateY(0px) scale(1)' },
        },
        'drift-left': {
          '0%': { transform: 'translateX(0px)' },
          '100%': { transform: 'translateX(-36px)' },
        },
        'drift-right': {
          '0%': { transform: 'translateX(0px)' },
          '100%': { transform: 'translateX(36px)' },
        },
      },
      animation: {
        'pop-in': 'pop-in 650ms cubic-bezier(0.22, 1.15, 0.36, 1) both',
        'pop-in-delayed': 'pop-in 650ms cubic-bezier(0.22, 1.15, 0.36, 1) 140ms both',
        'pop-in-later': 'pop-in 650ms cubic-bezier(0.22, 1.15, 0.36, 1) 260ms both',
        'drift-left': 'drift-left 8s ease-in-out infinite alternate',
        'drift-right': 'drift-right 8s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
};
