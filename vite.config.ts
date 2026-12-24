import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

// The admin area is a separate page (client/admin.html) with its own bundle, so none of
// its code ships with the public site. In development /admin/* is served by that page;
// in production vercel.json rewrites /admin/* to /admin.html.
const adminPages: Plugin = {
  name: "admin-pages",
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url && /^\/admin(\/|$)/.test(req.url)) req.url = "/admin.html";
      next();
    });
  },
};

export default defineConfig({
  plugins: [
    react(),
    adminPages,
    runtimeErrorOverlay(),
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer(),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, "client", "index.html"),
        admin: path.resolve(import.meta.dirname, "client", "admin.html"),
      },
    },
  },
  server: {
    // OFFICE_API=http://localhost:5197 sends /api to a test server on this computer.
    proxy: process.env.OFFICE_API ? { "/api": process.env.OFFICE_API } : undefined,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
