/** @type {import('tailwindcss').Config} */
module.exports = {
  // ESSENZIALE: I percorsi dove Tailwind cerca le classi
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {},
  },
  // *** DEVI INSERIRE QUESTA RIGA PER CARICARE DAISYUI ***
  plugins: [require("daisyui")]
};
