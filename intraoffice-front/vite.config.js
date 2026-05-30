import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";
import eslint from "vite-plugin-eslint";
import tailwindcss from "@tailwindcss/vite";
import svgr from "vite-plugin-svgr";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const createAlias = (alias) => path.resolve(__dirname, `src/${alias}`);

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      jsxRuntime: "automatic",
      fastRefresh: true,
    }),
    tailwindcss(),
    eslint(),
    svgr(),
  ],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": createAlias(""), //src/ 项目根目录
      "@components": createAlias("components"), //src/components， 组件目录
      "~img": createAlias("assets/images"), //src/assets/images， 图片资源目录
      "#type": createAlias("/types"), //src/types， 类型定义目录
    },
  },
});
