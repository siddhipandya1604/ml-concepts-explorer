import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        heading: ["Outfit", "Inter", "sans-serif"],
      },
      colors: {
        background: "#090d16",
        foreground: "#f8fafc",
        card: "rgba(17, 25, 40, 0.65)",
        border: "rgba(255, 255, 255, 0.06)",
        muted: "#94a3b8",
        brand: {
          blue: "#3b82f6",
          purple: "#8b5cf6",
          green: "#10b981",
        }
      },
      boxShadow: {
        glow: "0 0 15px rgba(59, 130, 246, 0.15)",
      }
    }
  },
  plugins: []
};

export default config;