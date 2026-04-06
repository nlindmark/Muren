import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "muren-bg": "#0a0a1a",
        "muren-card": "#12122a",
        "muren-accent": "#3b82f6",
        "muren-gold": "#f59e0b",
        "muren-green": "#22c55e",
        "muren-red": "#ef4444",
      },
      fontFamily: {
        display: ["var(--font-geist-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
