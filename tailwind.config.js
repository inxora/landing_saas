/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue':   '#139ED4',
        'brand-sky':    '#88D4E4',
        'brand-navy':   '#171D4C',
        'brand-wine':   '#771A53',
        'brand-fuchsia':'#D90E8C',
      },
      fontFamily: {
        sans: ['AnisettePetit', 'Oswald', 'Futura', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
