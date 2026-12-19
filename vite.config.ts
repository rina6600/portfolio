import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: 開発中は"/"(localhost:517x/でそのまま見られる)、ビルド時だけ
// GitHub Pagesのサブパス"/portfolio/"に切替える。routerのbasenameは
// import.meta.env.BASE_URL経由でこの値を自動追従する
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/portfolio/" : "/",
  plugins: [react()],
  server: {
    allowedHosts: true,
  },
}));