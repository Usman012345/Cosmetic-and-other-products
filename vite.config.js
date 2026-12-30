import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { BRAND_TEMPLATE } from './shared/brandTemplate.js';

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Keeps index.html <title>, meta description, theme-color, and favicon synchronized
 * with `shared/brandTemplate.js` at dev & build time for fast client onboarding.
 */
function brandHtmlTransformPlugin() {
  return {
    name: 'bagh-e-gul-html-meta',
    transformIndexHtml(html) {
      const title = escapeHtml(BRAND_TEMPLATE.seo.title.en);
      const description = escapeHtml(BRAND_TEMPLATE.seo.description.en);
      const themeColor = escapeHtml(BRAND_TEMPLATE.theme.colorWhite);
      const favicon = escapeHtml(BRAND_TEMPLATE.assets.faviconUrl);
      const faviconTypeAttr =
        favicon.endsWith('.svg') || favicon.startsWith('data:image/svg+xml')
          ? ' type="image/svg+xml"'
          : '';
      const ogImage = escapeHtml(BRAND_TEMPLATE.assets.ogImageUrl || '/og-cover.png');

      return html
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
        .replace(
          /<meta\s+name="description"[\s\S]*?\/>/,
          `<meta name="description" content="${description}" />`
        )
        .replace(
          /<meta\s+property="og:title"[\s\S]*?\/>/,
          `<meta property="og:title" content="${title}" />`
        )
        .replace(
          /<meta\s+property="og:description"[\s\S]*?\/>/,
          `<meta property="og:description" content="${description}" />`
        )
        .replace(
          /<meta\s+property="og:image"[\s\S]*?\/>/,
          `<meta property="og:image" content="${ogImage}" />`
        )
        .replace(
          /<meta\s+name="theme-color"[\s\S]*?\/>/,
          `<meta name="theme-color" content="${themeColor}" />`
        )
        .replace(
          /<link\s+rel="icon"[\s\S]*?\/>/,
          `<link rel="icon"${faviconTypeAttr} href="${favicon}" />`
        );
    },
  };
}

/**
 * Mounts the unified Express API directly inside Vite's dev/preview server
 * so both frontend and `/api/*` run on a single port (`5173`) with one command.
 */
function apothecaryApiDevPlugin() {
  return {
    name: 'bagh-e-gul-unified-api',
    async configureServer(server) {
      await import('dotenv/config');
      const { createApp } = await import('./api/_lib/app.js');
      const apiApp = createApp();
      server.middlewares.use(apiApp);
    },
    async configurePreviewServer(server) {
      await import('dotenv/config');
      const { createApp } = await import('./api/_lib/app.js');
      const apiApp = createApp();
      server.middlewares.use(apiApp);
    },
  };
}

export default defineConfig({
  plugins: [react(), brandHtmlTransformPlugin(), apothecaryApiDevPlugin()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['gsap', 'lenis'],
          'vendor-three': ['three'],
        },
      },
    },
  },
  server: {
    port: 5173,
    host: true,
  },
});
