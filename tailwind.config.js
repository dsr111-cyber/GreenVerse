/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#4CAF50",
        "primary-dark": "#2E7D32",
        "forest-green": "#2E7D32",
        "dark-bg": "#111827",
        "panel-bg": "#1F2937",
        "wood-accent": "#6D4C41",
        "gold-accent": "#FFC107",
        "warning": "#FF7043",
        "on-surface": "#F9FAFB",
        "text-secondary": "#D1D5DB",
        
        // Imported html variables mapped to tailwind config
        "surface-container": "#1F2937", 
        "secondary": "#D1D5DB",
        "tertiary": "#FFC107"
      },
      spacing: {
        "sidebar_width": "300px",
        "gutter": "24px",
        "md": "24px",
        "lg": "40px",
        "xl": "64px",
        "sm": "12px",
        "base": "8px"
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'cursive'],
        body: ['"VT323"', 'monospace']
      }
    }
  },
  plugins: [],
}
