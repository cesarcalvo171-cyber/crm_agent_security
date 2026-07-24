/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // "Luminous Assurance" White/Light Enterprise Palette
        primary: {
          DEFAULT: '#1A237E', // Royal Navy Accent
          dark: '#0D1344',
          hover: '#283593',
          light: '#3F51B5',
          subtle: '#E8EAF6',
        },
        secondary: {
          DEFAULT: '#2E7D32', // Deep Forest Green
          dark: '#1B5E20',
          hover: '#388E3C',
          light: '#4CAF50',
          subtle: '#E8F5E9',
        },
        tertiary: {
          DEFAULT: '#EF6C00', // Warm Amber / Orange
          dark: '#E65100',
          hover: '#F57C00',
          light: '#FF9800',
          subtle: '#FFF3E0',
        },
        neutral: {
          DEFAULT: '#FFFFFF', // White Primary
          50: '#FFFFFF',
          100: '#F8F9FA',
          200: '#F1F5F9',
          300: '#E2E8F0',
          400: '#CBD5E1',
          500: '#94A3B8',
          600: '#64748B',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
        }
      },
    },
  },
  plugins: [],
};
