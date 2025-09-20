/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(240 70% 50%)",
        accent: "hsl(170 70% 50%)",
        bg: "hsl(230 25% 95%)",
        surface: "hsl(0 0% 100%)",
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(230, 25%, 0%, 0.08)',
        'modal': '0 16px 48px hsla(230, 25%, 0%, 0.16)',
      },
      animation: {
        'pulse-ai': 'pulse 2s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'fadeIn': 'fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}