export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Poppins", "Inter", "system-ui", "sans-serif"]
      },
      colors: {
        grocery: {
          green: "#16A34A",
          orange: "#F97316",
          leaf: "#DCFCE7",
          ink: "#17231B"
        }
      },
      boxShadow: {
        card: "0 14px 40px rgba(23, 35, 27, 0.08)",
        lift: "0 18px 45px rgba(22, 163, 74, 0.18)"
      }
    }
  },
  plugins: []
};
