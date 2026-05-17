/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ---- Varela & Asociados (namespaced: va-*) ---- */
        "va-ink": "#0B0C0E",
        "va-charcoal": "#14161A",
        "va-slate": "#1C1F26",
        "va-graphite": "#2A2E37",
        "va-paper": "#FFFFFF",
        "va-mist": "#F5F6F8",
        "va-cloud": "#E7EAEF",
        "va-blue": "#0B4DA2",
        "va-blue-bright": "#1E63E9",
        "va-blue-deep": "#07306A",
        "va-muted": "#A7AEBA",
        "va-muted-ink": "#5A6373",
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      maxWidth: {
        container: "1200px",
      },
      letterSpacing: {
        eyebrow: "0.22em",
      },
      boxShadow: {
        "va-soft": "0 1px 2px rgba(11,12,14,0.04), 0 12px 32px rgba(11,12,14,0.06)",
        "va-card": "0 1px 2px rgba(11,12,14,0.05), 0 18px 50px rgba(11,12,14,0.08)",
        "va-glow": "0 0 0 1px rgba(255,255,255,0.06), 0 24px 60px rgba(11,77,162,0.18)",
      },
      backgroundImage: {
        "va-grid":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "va-radial":
          "radial-gradient(60% 60% at 70% 20%, rgba(30,99,233,0.20) 0%, rgba(11,12,14,0) 70%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.16,1,0.3,1) both",
        "fade-in": "fade-in 1s ease both",
      },
    },
  },
  plugins: [],
};
