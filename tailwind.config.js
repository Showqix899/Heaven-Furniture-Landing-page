/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        teal: "#131F1D",
        "teal-2": "#1A2A27",
        "teal-3": "#213632",
        ivory: "#F6F1E6",
        "ivory-2": "#EFE7D6",
        brass: "#BD9A5D",
        "brass-light": "#DEC48E",
        brown: "#3A2A1E",
        wood: "#A9744C",
        "wood-2": "#8A5D3A",

        background: "var(--background)",
        foreground: "var(--foreground)",

        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },

        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },

        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },

        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },

        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },

        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },

        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },

        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
      },

      fontFamily: {
        serif: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Work Sans"', "-apple-system", "system-ui", "sans-serif"],
      },

      fontSize: {
        xs: ["0.72rem", { lineHeight: "1" }],
        sm: ["0.78rem", { lineHeight: "1.5" }],
        base: ["1rem", { lineHeight: "1.5" }],
        lg: ["1.05rem", { lineHeight: "1.7" }],
        xl: ["1.15rem", { lineHeight: "1.4" }],
      },

      keyframes: {
        sway: {
          "0%, 100%": { transform: "rotate(-1.2deg)" },
          "50%": { transform: "rotate(1.4deg)" },
        },

        drift: {
          "0%": {
            transform: "translateY(0) translateX(0) rotate(0deg)",
            opacity: "0",
          },
          "10%": { opacity: "0.55" },
          "90%": { opacity: "0.35" },
          "100%": {
            transform: "translateY(-110vh) translateX(30px) rotate(160deg)",
            opacity: "0",
          },
        },

        "pulse-line": {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "1" },
        },

        reveal: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },

      animation: {
        sway: "sway 7s ease-in-out infinite",
        drift: "drift linear infinite",
        "pulse-line": "pulse-line 2.2s ease-in-out infinite",
        reveal: "reveal 0.9s cubic-bezier(0.16, 0.8, 0.24, 1) forwards",
      },

      backdropFilter: {
        none: "none",
        blur: "blur(10px)",
      },

      transitionTimingFunction: {
        smooth: "cubic-bezier(0.16, 0.8, 0.24, 1)",
      },

      spacing: {
        "6vw": "6vw",
      },

      maxWidth: {
        prose: "65ch",
      },

      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};