import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// Cambiar `site` por el dominio definitivo cuando se compre.
export default defineConfig({
  site: 'https://valmer.webkomagency.com',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});
