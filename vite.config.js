import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"), // alias '@' → 'src'
      "@components": path.resolve(__dirname, "src/components"), // Components folder
      "@contexts": path.resolve(__dirname, "src/contexts"), // Components folder
      "@data": path.resolve(__dirname, "src/data"),
      "@hoc": path.resolve(__dirname, "src/hoc"), // Components folder
      "@hooks": path.resolve(__dirname, "src/hooks"), // Components folder
      "@images": path.resolve(__dirname, "src/assets/images"), // Components folder
      "@lib": path.resolve(__dirname, "src/lib"), // Components folder
      "@routes": path.resolve(__dirname, "src/routes"), // Components folder
      "@utils": path.resolve(__dirname, "src/utils"), // Components folder
    },
  },
  server: {
    port: 3000,
    open: true,
    watch: {
      usePolling: true, // Fixes issues with file watching
    },
  },
});
