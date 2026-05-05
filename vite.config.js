import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  base: "./",
  build: {
    chunkSizeWarningLimit: 4000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const n = id.replace(/\\/g, "/");
          if (n.includes("node_modules")) return "vendor";
          if (n.includes("/js/main.js")) return "legacy-main";
        },
      },
    },
  },
});
