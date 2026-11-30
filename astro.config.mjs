import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import pagefind from "astro-pagefind";

export default defineConfig({
  site: "https://bdmendes.com",
  markdown: {
    shikiConfig: {
      themes: { light: "gruvbox-light-medium", dark: "everforest-dark" },
    },
  },
  vite: {
    plugins: [
      tailwindcss({
        applyBaseStyles: false,
      }),
    ],
  },
  integrations: [
    icon(),
    sitemap({ filter: (page) => !page.includes("/opfm") }),
    pagefind({
      indexConfig: {
        excludeSelectors: [".pagefind-exclude"],
        forceLanguage: "pt",
      },
    }),
  ],
});
