import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["var(--font-poppins)", "sans-serif"],
        montserrat: ["var(--font-montserrat)", "sans-serif"],
        sans: ["var(--font-montserrat)", "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        // Maisha Interiors Brand Colors
        "maisha-orange": "#E97F35",
        "charcoal-black": "#1E1E1E",
        "warm-beige": "#F5EDE3",
      },
      letterSpacing: {
        brand: "0.02em",
      },
    },
  },
};

export default config;

