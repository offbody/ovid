import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { host: "127.0.0.1", port: 5173 },
  preview: { host: "127.0.0.1", port: 4173 },
  // Keep Vite's standard artifact in dist; postbuild mirrors it to build for
  // hosting presets that use the Create React App output directory.
  build: {
    outDir: "dist",
  },
});
