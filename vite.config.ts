import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
          "motion-vendor": ["framer-motion", "motion"],
          "ui-vendor": ["lucide-react", "react-hot-toast"],
        },
      },
    },
    target: "es2022",
    minify: "esbuild",
    sourcemap: false,
  },
  server: {
    port: 5173,
  },
  preview: {
    port: 5173,
  },
});
