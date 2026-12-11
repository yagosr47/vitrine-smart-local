/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: 'var(--brand, #111827)',
        brandSoft: 'var(--brand-soft, #f3f4f6)',
      }
    }
  },
  plugins: []
}
