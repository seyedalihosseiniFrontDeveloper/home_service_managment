import { fileURLToPath, URL } from "node:url";
import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import dynamicImport from "vite-plugin-import-context";
import { quasar, transformAssetUrls } from "@quasar/vite-plugin";
import ViteRequireContext from "@originjs/vite-plugin-require-context";
// const env = loadEnv("mock", process.cwd(), "");
// https://vitejs.dev/config/
export default defineConfig(() => {
  return {
    build: {
      minify: true,
      minifyIdentifiers: true,
      minifySyntax: true,
      chunkSizeWarningLimit: 500,
      outDir: "./dist",
    },
    // esbuild: {
    //   drop: [],
    // },
    plugins: [
      vue({
        template: { transformAssetUrls },
      }),
      quasar({
        sassVariables: "./src/assets/styles/_quasar-variables.scss",
      }),
      dynamicImport(/*options*/),
      ViteRequireContext(),
    ],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    server: {
      port: 8081,
      watch: {},
      host: true,
      // host: "0.0.0.0",
    },
  };
});
