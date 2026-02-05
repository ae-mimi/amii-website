import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./content/**/*.{md,mdx}", "./public/admin/index.html"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        fog: "#f8fafc",
        pulse: "#6366f1"
      }
    }
  },
  plugins: []
};

export default config;
