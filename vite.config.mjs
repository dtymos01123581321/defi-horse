import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {},
  },
  define: {
    // Vite does not expose process.env by default; provide a shim for
    // any third-party library that expects it.
    "process.env": {},
    global: "globalThis",
  },
  build: {
    outDir: "build",
    sourcemap: false,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router-dom"],
          "vendor-web3": ["ethers"],
          "vendor-ui": ["react-bootstrap", "bootstrap", "react-toastify", "react-countdown"],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
    proxy: {
      "/api": {
        target: "http://localhost:3099",
        changeOrigin: true,
      },
    },
  },
});
