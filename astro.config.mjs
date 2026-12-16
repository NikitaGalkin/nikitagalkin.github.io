import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  output: 'static',
  site: process.env.PAGES_SITE || undefined,
  base: process.env.PAGES_BASE || '/',
  trailingSlash: 'always',
  integrations: [react()],
});
