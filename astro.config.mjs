import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://osmanog.lu',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  i18n: { defaultLocale: 'ku', locales: ['ku', 'tr', 'en'], routing: { prefixDefaultLocale: false } },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/gozeli/') })],
});
