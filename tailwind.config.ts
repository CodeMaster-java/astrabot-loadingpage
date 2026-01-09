import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "midnight": "#0b1021",
        "midnight-700": "#111834",
        "midnight-500": "#1b2342",
        "discord": "#5662f6",
        "mint": "#4ce1b6",
        "blush": "#e25486",
      },
      backgroundImage: {
        "grid": "radial-gradient(circle at center, rgba(255,255,255,0.06) 0.5px, transparent 0.5px)",
        "glow": "conic-gradient(from 180deg at 50% 50%, #5662f6, #4ce1b6, #e25486, #5662f6)",
      },
      boxShadow: {
        soft: "0 10px 50px rgba(0,0,0,0.35)",
        "card": "0 20px 60px rgba(0,0,0,0.45)",
      },
      borderRadius: {
        xl: "1.25rem",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.8s ease-in-out infinite",
        pulsefast: "pulsefast 1.6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-700px 0" },
          "100%": { backgroundPosition: "700px 0" },
        },
        pulsefast: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
