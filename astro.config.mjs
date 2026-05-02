import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: "https://connorhindley.com",
  integrations: [sitemap()],

  markdown: {
    shikiConfig: {
      theme: "dracula",
      wrap: true,
    },
  },

  adapter: cloudflare(),
});
