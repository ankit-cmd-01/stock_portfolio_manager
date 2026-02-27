﻿﻿﻿module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: "#F5F4F1",
          surface: "#FFFFFF",
          border: "#E6E1D8",
          text: "#101010",
          muted: "#6E7683",
          accent: "#D6795A",
          chip: "#F3EEE7",
          accent_soft: "#F2DDD4",
        },
      },
      boxShadow: {
        card: "0 8px 24px rgba(16, 16, 16, 0.05)",
        glow: "0 0 0 1px rgba(214, 121, 90, 0.25)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise 420ms ease-out",
      },
    },
  },
  plugins: [],
};
