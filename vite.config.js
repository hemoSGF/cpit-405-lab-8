import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The site is served from https://hemosgf.github.io/cpit-405-lab-8/
export default defineConfig({
  plugins: [react()],
  base: "/cpit-405-lab-8/",
});
