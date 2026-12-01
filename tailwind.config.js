module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      keyframes: {
        "vr-pulse": {
          "0%": { opacity: "0.1" },
          "100%": { opacity: "0.3" },
        },
      },
      animation: {
        "vr-pulse": "vr-pulse 8s ease-in-out infinite alternate",
      },
    },
  },
  future: {
    hoverOnlyWhenSupported: true,
  },
  plugins: [],
};
