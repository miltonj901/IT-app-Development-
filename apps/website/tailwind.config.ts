import type { Config } from "tailwindcss";
const config: Config = { content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { ink: "#101827", brand: "#1769aa", aqua: "#22b8a7", paper: "#f5f8fc" } } }, plugins: [] };
export default config;
