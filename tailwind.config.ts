import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Palette "Fanni's Education"
        ink: "#0F1B2D",          // texte principal, quasi-noir bleuté
        paper: "#FFFDF7",        // fond crème très légèrement chaud
        navy: {
          50: "#EEF2FB",
          100: "#DCE4F6",
          200: "#B3C4EA",
          300: "#7E98D8",
          400: "#3F62B0",
          500: "#1E3A8A",        // bleu principal
          600: "#182F70",
          700: "#132458",
          800: "#0E1A3F",
          900: "#0A1230"
        },
        sky: {
          400: "#3B82F6",
          500: "#2563EB"         // bleu accent / actions
        },
        amber: {
          50: "#FFFCF2",
          100: "#FEF6D8",
          200: "#FDE68A",        // jaune clair signature
          300: "#FBD35D",
          400: "#F5B93E"
        },
        leaf: {
          500: "#16A34A"
        },
        coral: {
          500: "#DC5A4E"
        }
      },
      fontFamily: {
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"]
      },
      backgroundImage: {
        "ruled-paper":
          "repeating-linear-gradient(to bottom, transparent, transparent 27px, rgba(30,58,138,0.08) 28px)"
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,27,45,0.04), 0 8px 24px -8px rgba(15,27,45,0.10)",
        tab: "0 -1px 0 rgba(15,27,45,0.06) inset"
      },
      borderRadius: {
        xl2: "1.25rem"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "tab-in": {
          "0%": { opacity: "0", transform: "translateX(-6px)" },
          "100%": { opacity: "1", transform: "translateX(0)" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "tab-in": "tab-in 0.4s ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
