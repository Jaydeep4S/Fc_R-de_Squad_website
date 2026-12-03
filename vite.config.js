import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  build: { chunkSizeWarningLimit: 1100 },
  plugins: [react()],
  preview: {
    host: true,
    allowedHosts: ["fc-r-de-squad-1.onrender.com", ".onrender.com"],
  },
});
