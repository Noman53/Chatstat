import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Standalone Vite setup for the Chatstat clone.
// Swiper and Lenis ship as classic-script bundles in public/assets/
// (the same builds the reference site loads) and are exposed as the
// window.Swiper / window.Lenis globals used by src/hooks/.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  preview: { port: 4173 },
});
