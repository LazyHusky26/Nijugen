import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  root: import.meta.dirname,
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // In dev, forward /api calls to the Bun server
    proxy: { "/api": "http://127.0.0.1:3001" },
  },
});
