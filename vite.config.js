import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dotenv from "dotenv";
dotenv.config();

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001,
    proxy: {
      "/api": {
        target: "https://chatbackend-y23r.onrender.com",
        // target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  }, 
});
