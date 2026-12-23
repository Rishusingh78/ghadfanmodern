import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#0755A6",
          navy: "#102B50",
          sky: "#2389E8",
          mist: "#F3F6FA"
        }
      }
    }
  },
  plugins: []
};

export default config;
