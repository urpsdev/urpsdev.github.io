import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://urps.in',
  // Emit privacy.html rather than privacy/index.html, so existing links keep working.
  build: { format: 'file' },
});
