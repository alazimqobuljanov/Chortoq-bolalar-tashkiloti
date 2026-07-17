import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Brand tokens ported 1:1 from the original stylesheet's CSS variables
        green: {
          deep: "#143C2B",
          DEFAULT: "#1F7A4D",
          bright: "#2FA864",
        },
        gold: {
          DEFAULT: "#C99A3C",
          soft: "#F3E3BE",
        },
        paper: "#FFFFFF",
        bg: "#F6F5EF",
        ink: {
          DEFAULT: "#1B2420",
          soft: "#5B6B62",
        },
        "sage-line": "#E1E7DF",
      },
      fontFamily: {
        display: ["var(--font-unbounded)", "sans-serif"],
        body: ["var(--font-manrope)", "sans-serif"],
      },
      borderRadius: {
        card: "20px",
      },
      maxWidth: {
        shell: "1320px",
      },
    },
  },
  plugins: [],
};

export default config;
