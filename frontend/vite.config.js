import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // En local : /api/... est redirigé vers l'API Express (port 3000)
    proxy: { "/api": "http://localhost:3000" },
  },
});
