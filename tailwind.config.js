module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./pages/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        sm: "100%",
        md: "728px",
        lg: "984px",
        xl: "1240px",
      },
    },
    extend: {
      colors: {
        "salinas-50": "#f2f8fc",
        "salinas-100": "#d9edf8",
        "salinas-200": "#b3daf1",
        "salinas-300": "#80bfe6",
        "salinas-400": "#4da4db",
        "salinas-500": "#1a89d0",
        "salinas-600": "#146fa6",
        "salinas-700": "#0f557d",
        "salinas-800": "#093b54",
        "salinas-900": "#04212b",
        "salinas-gold": "#f0c24b",
        overlay: "rgba(0,0,0,0.5)"
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        salinas: "0 2px 8px rgba(0, 85, 133, 0.15)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      backgroundImage: {
        "salinas-gradient": "linear-gradient(90deg, #1a89d0, #0f557d)",
        "cidade-salinas": "url('/imagens/cidadeSalinas.jpg')",
      },
    },
  },
  plugins: [],
};
