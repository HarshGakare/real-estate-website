import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f4f6f8",
          100: "#e4e9ed",
          400: "#5b7288",
          600: "#33495c",
          800: "#1c2b39",
          900: "#131f2a",
        },
        brass: {
          50: "#faf5e9",
          200: "#ecd8a3",
          400: "#c99a4a",
          500: "#b5843a",
          600: "#96692c",
        },
        primary: {
          50: "#f4f6f8",
          100: "#e4e9ed",
          500: "#33495c",
          600: "#1c2b39",
          700: "#131f2a",
          900: "#0b141c",
        },
        accent: {
          400: "#c99a4a",
          500: "#b5843a",
          600: "#96692c",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
       display: ["var(--font-cormorant-garamond)", "serif"],
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.3s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
