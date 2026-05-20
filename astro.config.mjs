import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://example.netlify.app',
  devToolbar: {
    enabled: false,
  },
  vite: {
    optimizeDeps: {
      // This keeps local Windows sandbox builds from crawling parent folders.
      disabled: true,
      entries: [],
      include: [],
      noDiscovery: true,
    },
  },
});
