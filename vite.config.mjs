import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Frontend-only build. No API proxy, no backend — all product data
// is bundled locally from src/data/products.js.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
  preview: {
    port: Number(process.env.PORT) || 3000,
    host: true,
    allowedHosts: true,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
