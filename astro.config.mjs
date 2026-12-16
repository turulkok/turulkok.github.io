import { defineConfig } from "astro/config";
import tailwind from "@tailwindcss/vite";

const review = process.argv.includes("review");
export default defineConfig({
  site: review ? undefined : "https://turulkok.github.io",
  output: "static",
  outDir: review ? ".review" : "dist",
  trailingSlash: "always",
  build: { format: "directory" },
  devToolbar: { enabled: false },
  vite: { plugins: [tailwind()] },
});
