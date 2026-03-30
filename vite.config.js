import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";

export default defineConfig({
  plugins: [
    mdx({ providerImportSource: "@mdx-js/react" }), // ← MDX PRIMERO
    react(), // ← React DESPUÉS
  ],
  server: {
    port: 5173,
    strictPort: true,
    mimeTypes: {
      ".data": "application/octet-stream",
      ".wasm": "application/wasm",
      ".framework.js": "application/javascript",
      ".js": "application/javascript",
    },
  },
  build: {
    outDir: "dist",
  },
  base: "./",
  publicDir: "public",
});
