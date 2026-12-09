import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}",
  ],
  theme: {
    extend: {
      colors: {
        // "highlight": "#ea5440",
        "highlight": "#E3170A",
        // "accent": "#eaeee7",
        "accent": "#FAF9F6",
        "bg": "#ffffff",
        "fg": "#1A1F16",
      },
      fontFamily: {
        title: ["Hoefler Text", ...defaultTheme.fontFamily.serif],
        body: ["ABC Diatype",   ...defaultTheme.fontFamily.serif],
        // deco: ["Jost"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
