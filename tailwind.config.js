module.exports = {
  content: ["./index.html", "./projects.html"],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: "#0a0a0a",
          light: "#1a1a1a"
        },
        accent: {
          orange: "rgba(251, 146, 60, 0.3)"
        }
      },
      animation: {
        'grid-pulse': 'gridPulse 8s ease-in-out infinite',
        'float-up': 'floatUp 15s linear infinite'
      },
      keyframes: {
        gridPulse: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.7' }
        },
        floatUp: {
          '0%': { transform: 'translateY(100vh) rotate(0deg)' },
          '100%': { transform: 'translateY(-100vh) rotate(360deg)' }
        }
      },
      backgroundImage: {
        'square-mesh': `
          linear-gradient(to right, rgba(251, 146, 60, 0.05) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(251, 146, 60, 0.05) 1px, transparent 1px)
        `,
      }
    }
  },
  plugins: [],
}