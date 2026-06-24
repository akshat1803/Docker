import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,        // needed so the dev server is reachable from outside the container
    port: 5173,
    proxy: {
      "/api": {
        target: "http://server:5000",   // "server" = docker-compose service name
        changeOrigin: true,
      },
    },
  },
});
