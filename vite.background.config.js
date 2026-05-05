// vite.background.config.js
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    target: "node16",
    rollupOptions: {
      input: resolve(__dirname, "src/background/index.ts"),
      output: {
        entryFileNames: "assets/background.js"
      }
    },
    emptyOutDir: false,
    outDir: "dist/tmp"
  }
});