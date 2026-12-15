import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": new URL("src", import.meta.url).pathname } },
  // The plugin's content policy has no room for data: fonts.
  build: { assetsInlineLimit: 0, license: { fileName: "licenses.md" } },
});
