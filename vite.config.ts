import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  build: {
    // Target modern browsers for smaller bundles
    target: "es2020",

    // Enable source maps only for debugging (disable in prod for smaller files)
    sourcemap: false,

    // Inline assets under 4kb directly into CSS/HTML (reduces requests)
    assetsInlineLimit: 4096,

    // CSS code splitting — each chunk gets its own CSS file
    cssCodeSplit: true,

    // Minify with esbuild (fast & effective)
    minify: "esbuild",

    rollupOptions: {
      output: {
        // Manual chunk splitting — keeps vendor libs separate for better caching
        manualChunks(id) {
          if (id.includes("node_modules/react") || id.includes("node_modules/react-dom")) return "vendor-react";
          if (id.includes("node_modules/gsap")) return "vendor-gsap";
          if (id.includes("node_modules/three")) return "vendor-three";
          if (id.includes("node_modules/lenis") || id.includes("node_modules/@studio-freight/lenis")) return "vendor-lenis";
        },

        // Deterministic chunk names for better CDN caching
        chunkFileNames: "assets/js/[name]-[hash].js",
        entryFileNames: "assets/js/[name]-[hash].js",
        assetFileNames: "assets/[ext]/[name]-[hash].[ext]",
      },
    },

    // Raise warning threshold — three.js is large by design
    chunkSizeWarningLimit: 1000,
  },

  // Dev server optimisations
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
    },
  },

  // Optimise pre-bundling during dev
  optimizeDeps: {
    include: ["react", "react-dom", "gsap", "lenis"],
  },
});
