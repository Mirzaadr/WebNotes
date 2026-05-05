// vite.popup.config.js
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    target: "esnext",
    rollupOptions: {
      input: resolve(__dirname, "src/popup/index.html"),
      output: {
        entryFileNames: "assets/popup.js",
      }
    },
    emptyOutDir: false,
    outDir: "dist/tmp",
  }
});