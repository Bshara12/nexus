import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { fontFamily: { inter:["Inter","sans-serif"], orbitron:["Orbitron","monospace"] } } },
  plugins: [],
};
export default config;
