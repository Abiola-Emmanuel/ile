const colors = require("./src/theme/colors");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors,
      fontFamily: {
        display: ["BricolageGrotesque_700Bold"],
        "display-semibold": ["BricolageGrotesque_600SemiBold"],
      },
      fontSize: {
        screen: ["32px", "38px"],
        title: ["26px", "32px"],
        price: ["20px", "26px"],
        body: ["16px", "23px"],
        meta: ["13px", "18px"],
      },
      borderRadius: { photo: "20px", input: "14px" },
    },
  },
  plugins: [],
};
