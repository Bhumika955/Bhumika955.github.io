/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FBF8F2",
        paper: "#FFFDF8",
        ink: "#2A2931",
        mute: "#68656F",
        line: "#E6DFD2",
        sage: { soft: "#DDE7D8", DEFAULT: "#B9CDB3", deep: "#3F5E48" },
        rose: { soft: "#F4DEDC", DEFAULT: "#E8BDBA", deep: "#8F4650" },
        lav: { soft: "#E5DFF2", DEFAULT: "#C9BEE6", deep: "#5E5393" },
        sky: { soft: "#DCE8F2", DEFAULT: "#B9D0E5", deep: "#3F6584" },
        peach: { soft: "#F8E4D2", DEFAULT: "#F0C8A8", deep: "#86482A" },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', "ui-sans-serif", "system-ui"],
        sans: ['"Inter Variable"', "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        soft: "0 1px 0 rgba(42,41,49,.04), 0 18px 40px -22px rgba(42,41,49,.28)",
        lift: "0 2px 0 rgba(42,41,49,.04), 0 30px 54px -24px rgba(42,41,49,.38)",
      },
      keyframes: {
        bob: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-7px)" } },
      },
      animation: { bob: "bob 5.5s ease-in-out infinite" },
    },
  },
  plugins: [],
};
