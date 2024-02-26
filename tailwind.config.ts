import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#edf7ee",
          100: "#cbf6db",
          500: "#4ac55e",
          700: "#3ba34a",
          900: "#338f51",
        },
      },
    },
  },
  plugins: [],
};
export default config;
