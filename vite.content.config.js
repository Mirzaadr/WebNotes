// vite.content.config.js
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        content: resolve(__dirname, "src/content/index.ts"),
        // "content-main": resolve(__dirname, "src/content/main.ts")
      },
      output: {
        entryFileNames: "assets/[name].js"
      }
    },
    emptyOutDir: false,
    outDir: "dist/tmp"
  }
});