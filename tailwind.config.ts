import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-kumbh)", "sans-serif"],
        display: ["var(--font-syne)", "sans-serif"],
      },
      colors: {
        ink: "#07111a",
        surface: "#0e1c29",
        raised: "#162837",
        line: "#223747",
        fg: "#f1f5f8",
        muted: "#a8b8c5",
        sand: "#e3d3be",
      },
      borderRadius: {
        card: "20px",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.23, 1, 0.32, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
