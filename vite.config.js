import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  // We remove the base path so it works at the root of your Vercel domain
  plugins: [react()],
  server: {
    // Keeping this only for your local development convenience
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});
