export default {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        onDutyNavy: "#020617",
        onDutyWine: "#3B0B2F",
        onDutyGold: "#FACC15",
        onDutyMint: "#D1F4DD",
      },
      fontFamily: {
        sans: ["Arimo", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
