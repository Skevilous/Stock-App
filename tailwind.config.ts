import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "jse-green": "#059669",
        "jse-dark": "#0f172a",
        "ex-dividend": "#ef4444",
        "payment-date": "#3b82f6",
        "gain": "#16a34a",
        "loss": "#dc2626",
      },
    },
  },
  plugins: [],
};

export default config;
