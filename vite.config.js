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
      "@components": path.resolve(__dirname, "src/components"),
      "@contexts": path.resolve(__dirname, "src/contexts"), 
      "@data": path.resolve(__dirname, "src/data"),
      "@hoc": path.resolve(__dirname, "src/hoc"),
      '@helpers': path.resolve(__dirname, 'src/components/helpers'),
      "@hooks": path.resolve(__dirname, "src/hooks"),
      "@images": path.resolve(__dirname, "src/assets/images"),
      "@lib": path.resolve(__dirname, "src/lib"),
      "@pages": path.resolve(__dirname, "src/components/ui/Page"),
      "@routes": path.resolve(__dirname, "src/routes"),
      "@utils": path.resolve(__dirname, "src/utils"), 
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
