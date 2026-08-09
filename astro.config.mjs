import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

export default defineConfig({
  server: {
    port: 3000,
    host: true
  },
  site: 'https://elektropasja.pl',
  integrations: [icon()],
  i18n: {
    defaultLocale: 'pl',
    locales: ['pl', 'en'],
    routing: {
      prefixDefaultLocale: false
    }
  }
});
