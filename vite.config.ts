import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import vuetify from "vite-plugin-vuetify";
import path from "path";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load .env variables (e.g. API base URLs)
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [
      vue(),
      vuetify({
        styles: { configFile: "src/styles/settings.scss" },
      }),
    ],

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    server: {
      host: "0.0.0.0", // allows access from LAN/mobile
      port: 5173,
      open: true,

      // Fix CORS issue using proxy
      proxy: {
        "/api": {
          target: env.VITE_API_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ""),
        },
      },
    },
  };
});
