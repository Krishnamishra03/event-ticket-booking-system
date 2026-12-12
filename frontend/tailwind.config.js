/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        slateInk: '#111827',
        slateCharcoal: '#374151',
        slateMuted: '#6B7280',
        slateSilver: '#D1D5DB',
        slateSoft: '#E5E7EB',
        slateCanvas: '#F9FAFB'
      }
    }
  },
  plugins: []
};
