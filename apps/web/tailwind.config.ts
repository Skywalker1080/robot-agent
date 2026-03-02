import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#c3603c",
        "secondary-text": "#b1ada1",
        "background-light": "#f8f6f6",
        "background-dark": "#1e1614",
        "accent-cloudy": "#b1ada1",
      },
      fontFamily: {
        display: ["JetBrains Mono", "Space Grotesk", "monospace"],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
    },
  },
  plugins: [],
};

export default config;
