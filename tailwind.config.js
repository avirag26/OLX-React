const flowbite = require("flowbite/plugin");

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "node_modules/flowbite/**/*.js",       // flowbite core
    "node_modules/flowbite-react/**/*.js", // flowbite-react components
  ],
  theme: {
    extend: {},
  },
  plugins: [flowbite],
};