import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-navy": "#1B3A6B",
        "brand-navy-light": "#243F70",
        "brand-gold": "#C9A84C",
        "brand-off-white": "#F8F7F4",
        "brand-text-dark": "#1A1A1A",
        "brand-text-muted": "#5A5A5A",
      },
      fontFamily: {
        serif: ["var(--font-dm-serif)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
