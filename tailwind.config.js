/** Design tokens taken from the reference site's CSS variables.
 *  Breakpoints are expressed with arbitrary variants matching the
 *  reference media queries exactly (max-[991px], max-[767px],
 *  max-[479px], min-[1280px], min-[1440px], min-[1920px]). */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        "logo-green": "#29d169",
        "brand-green": "#66ce74",
        "dark-green": "#2b4030",
        "dark-blue": "#0c3261",
        "light-green": "#e8fadf",
        "bright-yellow": "#fada4a",
        "brand-blue": "#2d96ff",
        "neutral-gray": "#f3f3f3",
        "light-blue": "#e1f0f4",
        "dark-gray": "#aaaaaa",
      },
      fontFamily: {
        sans: ["'DM Sans'", "sans-serif"],
        display: ["'Mark Pro'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
