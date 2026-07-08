import type { Config } from "tailwindcss";

/**
 * Tokens de design Blossom Caen.
 * Source de verite unique : couleurs, typographies, espacements, ombres et
 * easing relevee dans DESIGN.md. Aucun hex en dur dans le JSX, tout passe ici.
 */
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F5EFE0", // fond principal
        "off-white": "#FBF7EE", // cards, formulaire
        pine: "#1E5631", // brand primaire / titres
        terracotta: {
          DEFAULT: "#D94E1F", // accent / CTA
          deep: "#B83E16", // hover, contraste AA
        },
        salmon: "#D38A6E", // accent doux
        mustard: "#E3A92A", // coeurs de fleurs / highlight
        teal: "#0F7A7A", // contact, footer, devanture
        gold: "#C2A14E", // details / lettrage
        ink: {
          DEFAULT: "#2B2118", // texte principal
          soft: "#5E5446", // texte secondaire
        },
        sand: "#D6CBB3", // bordures / separateurs
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1200px",
      },
      borderRadius: {
        card: "16px",
        field: "10px",
        pill: "9999px",
      },
      boxShadow: {
        card: "0 2px 10px rgba(43,33,24,.08)",
        "card-hover": "0 10px 28px rgba(43,33,24,.14)",
        "cta-hover": "0 6px 16px rgba(43,33,24,.18)",
        nav: "0 2px 12px rgba(43,33,24,.07)",
      },
      transitionTimingFunction: {
        // easing standard DESIGN.md
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "bounce-soft": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(6px)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        "logo-pop": {
          "0%": { opacity: "0", transform: "scale(0.85)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "bounce-soft": "bounce-soft 1.5s cubic-bezier(0.22, 1, 0.36, 1) infinite",
        "fade-in": "fade-in 500ms cubic-bezier(0.22, 1, 0.36, 1) both",
        "spin-slow": "spin-slow 2.4s linear infinite",
        "logo-pop": "logo-pop 700ms cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
