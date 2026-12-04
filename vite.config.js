import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Relative assets make this easier to deploy to a GitHub Pages project site.
  base: "./"
});