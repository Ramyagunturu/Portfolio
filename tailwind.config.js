/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#D9EAEB',
        foreground: '#172024',
        chart: {
          sea: '#D9EAEB',
          seaDeep: '#C5DDE0',
          parchment: '#F6F1E5',
          paper: '#FBF8F1',
          ink: '#172024',
          muted: '#526268',
          coral: '#C4552D',
          teal: '#226B68',
          brass: '#B5892E',
          line: 'rgba(23, 32, 36, 0.14)',
        },
      },
      fontFamily: {
        sans: ['Inter Tight', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Inter Tight', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      animation: {
        'bob': 'bob 5s ease-in-out infinite',
        'bob-slow': 'bob 7s ease-in-out 1s infinite',
        'spin-slow': 'spin 40s linear infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        bob: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
