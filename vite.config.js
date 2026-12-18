import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";   // neu
import { fileURLToPath, URL } from "node:url";

const src = (p = "") => fileURLToPath(new URL(`./src/${p}`, import.meta.url));

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  base: '/React/', // GitHub Pages: https://snm-ayman.github.io/React/
  resolve: {
    alias: {
      "@": src(),
      "@scss": src("scss"),
      "@components": src("components"),
      "@assets": src("assets"),
      "@data": src("data"),
    },
  },

  server: {
    port: 5173,
    open: true,
  },

  preview: {
    port: 4173,
  },

  build: {
    outDir: "dist",
    sourcemap: true,
  },

  dev: {
    sourcemap: { css: true },
  },

  css: {
    preprocessorOptions: {
      scss: {
        // nutzt automatisch sass-embedded
        loadPaths: [src("scss")],
        quietDeps: true,
      },
    },
  },
});
