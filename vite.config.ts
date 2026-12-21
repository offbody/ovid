import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { host: "127.0.0.1", port: 5173 },
  preview: { host: "127.0.0.1", port: 4173 },
  // Timeweb's React preset publishes `build` by default. Keep the Vite
  // artifact there so a successful build is also the published artifact.
  build: {
    outDir: "build",
    emptyOutDir: false,
  },
});
