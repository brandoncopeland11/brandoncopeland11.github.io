import { resolve } from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const isUserPage = repositoryName.endsWith(".github.io");

const cssBeforeJs = () => ({
  name: "css-before-js",
  transformIndexHtml: {
    order: "post",
    handler(html) {
      const cssLink = html.match(
        /<link rel="stylesheet" crossorigin href="\/assets\/[^"]+\.css">/
      )?.[0];
      const jsScript = html.match(
        /<script type="module" crossorigin src="\/assets\/[^"]+\.js"><\/script>/
      )?.[0];

      if (!cssLink || !jsScript || html.indexOf(cssLink) < html.indexOf(jsScript)) {
        return html;
      }

      return html.replace(cssLink, "").replace(jsScript, `${cssLink}\n    ${jsScript}`);
    },
  },
});

const pages = {
  main: resolve(__dirname, "index.html"),
  "collection-ads": resolve(__dirname, "case-studies/collection-ads/index.html"),
  "add-to-list-ux": resolve(__dirname, "case-studies/add-to-list-ux/index.html"),
  "flyer-swiping": resolve(__dirname, "case-studies/flyer-swiping/index.html"),
  "efficient-score-submission": resolve(
    __dirname,
    "case-studies/efficient-score-submission/index.html"
  ),
  "exploring-leagues": resolve(__dirname, "case-studies/exploring-leagues/index.html"),
  "fusion-play": resolve(__dirname, "case-studies/fusion-play/index.html"),
};

export default defineConfig({
  base: process.env.GITHUB_ACTIONS && repositoryName && !isUserPage ? `/${repositoryName}/` : "/",
  plugins: [react(), tailwindcss(), cssBeforeJs()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
  server: {
    watch: {
      ignored: [
        "**/public/case-studies/**",
        "**/.tmp_*/**",
      ],
    },
  },
  build: {
    rollupOptions: {
      input: pages,
      output: {
        manualChunks: (id) => (id.includes("node_modules") ? "vendor" : undefined),
      },
    },
  },
});
