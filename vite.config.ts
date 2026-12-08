import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Runs after vite:singlefile in generateBundle to relocate the inlined IIFE
 * bundle from <head> to the end of <body> without `type="module" crossorigin`,
 * so opening dist/index.html directly via `file://` executes reliably.
 */
function fileProtocolSafeHtml(): Plugin {
  return {
    name: "file-protocol-safe-html",
    enforce: "post",
    generateBundle(_, bundle) {
      const htmlChunk = bundle["index.html"];
      if (!htmlChunk || htmlChunk.type !== "asset" || typeof htmlChunk.source !== "string") {
        return;
      }
      const html = htmlChunk.source;
      const re = /<script type="module"[^>]*>([\s\S]*?)<\/script>/;
      const match = re.exec(html);
      if (!match || match[1].trim().length === 0) return;

      const scriptCode = match[1];
      const withoutHeadScript =
        html.slice(0, match.index) + html.slice(match.index + match[0].length);
      const bodyCloseIdx = withoutHeadScript.lastIndexOf("</body>");
      if (bodyCloseIdx === -1) return;

      htmlChunk.source =
        withoutHeadScript.slice(0, bodyCloseIdx) +
        `<script>${scriptCode}</script>\n  ` +
        withoutHeadScript.slice(bodyCloseIdx);
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [
    react(),
    tailwindcss(),
    viteSingleFile(),
    fileProtocolSafeHtml(),
  ],
  build: {
    rollupOptions: {
      output: {
        format: "iife",
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
