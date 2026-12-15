/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#0F0724',
        foreground: '#F8F7FF',
        hostinger: {
          purple: '#673DE6',
          purpleHover: '#5025D1',
          lavender: '#8C85FF',
          softLavender: '#EBE4FF',
          indigo: '#2F1C6A',
          deepIndigo: '#1A0B3B',
          obsidian: '#0F0724',
          surfaceLight: '#FAF9FF',
          ink: '#1D1E20',
          mutedInk: '#5C5F6E',
        },
        primary: {
          50: '#F4F1FF',
          100: '#EBE4FF',
          400: '#8C85FF',
          500: '#673DE6',
          600: '#5025D1',
          700: '#2F1C6A',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 7s ease-in-out 1.8s infinite',
        'gradient-shift': 'gradientShift 10s ease infinite',
        'marquee': 'marquee 28s linear infinite',
        'shimmer': 'shimmer 2.6s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
      },
    },
  },
  plugins: [],
};
