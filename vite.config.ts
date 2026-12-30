import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { imagetools } from "vite-imagetools";

const repo = process.env.GITHUB_REPOSITORY?.split("/").pop();
const base = process.env.VITE_BASE_PATH ||
  (repo && !repo.toLowerCase().endsWith(".github.io") ? `/${repo}/` : "/");

// Makes the smaller copies of project photos that src/data/media.ts asks for.
// Only runs for the published site; "npm run dev" shows the original files.
// Finished copies are kept in node_modules/.cache, so later builds are quick.
const resizePhotos = {
  ...imagetools({ include: /^[^?]+\.(avif|jpe?g|png|webp)(\?.*)?$/i }),
  apply: "build" as const,
};

export default defineConfig({
  base,
  plugins: [react(), resizePhotos],
  build: { cssMinify: false },
});
