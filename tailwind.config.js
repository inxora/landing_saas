/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* SaaS: navy + vino (landing comercial usa cian/fucsia) */
        'brand-blue':   '#171D4C',
        'brand-sky':    '#9d8494',
        'brand-navy':   '#171D4C',
        'brand-wine':   '#771A53',
        'brand-fuchsia':'#771A53',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Anisette Petite"', '"Anisette Petit"', 'Outfit', 'Inter', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
}
