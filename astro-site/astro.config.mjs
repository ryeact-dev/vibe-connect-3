// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// The site URL drives canonical URLs, JSON-LD, the sitemap, robots.txt and llms.txt.
// It defaults to the production domain; set PUBLIC_SITE_URL in the host's build environment to override it.
const site = process.env.PUBLIC_SITE_URL || "https://vibeconnectvs.com";

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "never",
  build: { format: "file", inlineStylesheets: "auto" },
  compressHTML: true,
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
  integrations: [
    react(),
    sitemap({
      filter: (page) => !/\/(404|thank-you|orientation|application-page)$/.test(page),
      serialize(item) {
        // Pages whose content changes with pay updates carry the last-updated date.
        item.lastmod = process.env.SITEMAP_LASTMOD || "2026-12-03";
        const path = new URL(item.url).pathname;
        item.priority = path === "/" ? 1.0 : path === "/privacy-policy" || path === "/terms" ? 0.3 : 0.8;
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
