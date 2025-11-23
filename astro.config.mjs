// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";
import preact from "@astrojs/preact";
// https://astro.build/config
export default defineConfig({
    integrations: [tailwind(), preact()],
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
    routing: {
      prefixDefaultLocale: false // tudominio.com (en) y tudominio.com/es (es)
    }
  },
  site: 'https://arcraiderscountdown.com'
});
