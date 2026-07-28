import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#4F46E5", // indigo — brand/CTA
        secondary: "#0EA5A0", // teal — accents/success
        accent: "#F59E0B", // amber — highlights/badges
        neutral: "#F8FAFC",
      },
      borderRadius: {
        card: "0.75rem",
      },
    },
  },
  plugins: [],
};
export default config;
